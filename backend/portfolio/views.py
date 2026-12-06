"""API views for Chhayakanta's 3D Japanese Town Portfolio."""
from pathlib import Path
import logging
import os
import uuid
from django.conf import settings
from django.core.mail import EmailMessage
from django.core.signing import BadSignature, SignatureExpired, TimestampSigner
from django.http import FileResponse, Http404
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .cms_defaults import DEFAULT_CMS_DATA
from .models import (
    Achievement,
    AdminAccount,
    Building,
    ContactMessage,
    Experience,
    PortfolioCMS,
    Profile,
    Project,
    SkillCategory,
    TownNPC,
)
from .serializers import (
    AchievementSerializer,
    BuildingSerializer,
    ContactMessageSerializer,
    ExperienceSerializer,
    PortfolioCMSSerializer,
    ProfileSerializer,
    ProjectSerializer,
    SkillCategorySerializer,
    TownNPCSerializer,
)

ADMIN_SIGNER = TimestampSigner(salt="portfolio-admin-auth")
ADMIN_TOKEN_MAX_AGE = 60 * 60 * 24 * 7  # 7 days


def _get_or_create_cms() -> PortfolioCMS:
    cms = PortfolioCMS.objects.first()
    if not cms:
        cms = PortfolioCMS.objects.create(**DEFAULT_CMS_DATA)
    return cms


def _require_admin(request):
    """Verify Bearer signed token and return AdminAccount or None."""
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None
    token = auth_header.split(" ", 1)[1].strip()
    try:
        email = ADMIN_SIGNER.unsign(token, max_age=ADMIN_TOKEN_MAX_AGE)
    except (BadSignature, SignatureExpired):
        return None
    return AdminAccount.objects.filter(email=email).first()


@api_view(["GET"])
def town_bootstrap(request):
    """Return the complete initial town dataset in one payload for instant 3D scene startup."""
    profile = Profile.objects.first()
    buildings = Building.objects.prefetch_related(
        "experiences", "projects", "achievements"
    ).all()
    skills = SkillCategory.objects.all()
    npcs = TownNPC.objects.all()

    return Response(
        {
            "profile": ProfileSerializer(profile).data if profile else None,
            "buildings": BuildingSerializer(buildings, many=True).data,
            "skills": SkillCategorySerializer(skills, many=True).data,
            "npcs": TownNPCSerializer(npcs, many=True).data,
            "stats": {
                "buildings_count": buildings.count(),
                "projects_count": Project.objects.count(),
                "internships_count": Experience.objects.count(),
                "achievements_count": Achievement.objects.count(),
                "npcs_count": npcs.count(),
            },
        }
    )


@api_view(["GET"])
def profile_detail(request):
    """Return Chhayakanta's profile and skill categories."""
    profile = Profile.objects.first()
    if not profile:
        return Response({"detail": "Profile not seeded."}, status=status.HTTP_404_NOT_FOUND)
    return Response(
        {
            "profile": ProfileSerializer(profile).data,
            "skills": SkillCategorySerializer(SkillCategory.objects.all(), many=True).data,
        }
    )


@api_view(["GET"])
def building_list(request):
    """Return all interactive town buildings/stores/restaurants."""
    buildings = Building.objects.prefetch_related(
        "experiences", "projects", "achievements"
    ).all()
    return Response(BuildingSerializer(buildings, many=True).data)


@api_view(["GET"])
def building_detail(request, slug):
    """Return detailed interior data for a specific building."""
    building = get_object_or_404(
        Building.objects.prefetch_related("experiences", "projects", "achievements"),
        slug=slug,
    )
    return Response(BuildingSerializer(building).data)


@api_view(["GET"])
def project_list(request):
    """Return all projects, optionally filtered by category or building slug."""
    qs = Project.objects.select_related("building").all()
    building_slug = request.query_params.get("building")
    if building_slug:
        qs = qs.filter(building__slug=building_slug)
    return Response(ProjectSerializer(qs, many=True).data)


@api_view(["GET"])
def experience_list(request):
    """Return all internship experiences."""
    return Response(ExperienceSerializer(Experience.objects.all(), many=True).data)


@api_view(["GET"])
def achievement_list(request):
    """Return all honors and achievements."""
    return Response(AchievementSerializer(Achievement.objects.all(), many=True).data)


@api_view(["GET"])
def npc_list(request):
    """Return all clickable town villagers and their routes."""
    return Response(TownNPCSerializer(TownNPC.objects.all(), many=True).data)


@api_view(["GET", "POST"])
def contact_messages(request):
    """Persist contact message to NeonDB and send email notification via Gmail SMTP."""
    if request.method == "POST":
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            msg = serializer.save()
            email_sent = False
            try:
                subject_line = f"[Portfolio Contact] {msg.subject or 'New Message'} — from {msg.name}"
                body_text = (
                    f"New portfolio contact message received!\n\n"
                    f"Name: {msg.name}\n"
                    f"Email: {msg.email}\n"
                    f"Subject / Phone: {msg.subject or 'N/A'}\n"
                    f"Source: {msg.building_context or 'Portfolio'}\n\n"
                    f"Message:\n{msg.message}\n"
                )
                mail = EmailMessage(
                    subject=subject_line,
                    body=body_text,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    to=[settings.CONTACT_RECIPIENT_EMAIL],
                    reply_to=[msg.email],
                )
                mail.send(fail_silently=False)
                email_sent = True
            except Exception as exc:
                logging.getLogger(__name__).warning("Failed to send contact email: %s", exc)

            return Response(
                {
                    "status": "sent",
                    "email_sent": email_sent,
                    "message": (
                        "Your message was saved and emailed directly to Chhayakanta!"
                        if email_sent
                        else "Your message was saved to the database for Chhayakanta!"
                    ),
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    recent = ContactMessage.objects.all()[:10]
    return Response(
        {
            "count": ContactMessage.objects.count(),
            "recent": ContactMessageSerializer(recent, many=True).data,
        }
    )


@api_view(["GET"])
def resume_download(request):
    """Serve Chhayakanta's original PDF resume directly."""
    pdf_path = Path(settings.WORKSPACE_ROOT) / "Chhayakanta_Resume (10).pdf"
    if not pdf_path.exists():
        raise Http404("Resume PDF not found.")
    return FileResponse(
        open(pdf_path, "rb"),
        content_type="application/pdf",
        as_attachment=False,
        filename="Chhayakanta_Maharana_Resume.pdf",
    )


@api_view(["GET"])
def cms_public(request):
    """Public endpoint returning the live CMS configuration, theme, and sections."""
    cms = _get_or_create_cms()
    return Response(PortfolioCMSSerializer(cms).data)


@api_view(["POST"])
def cms_admin_login(request):
    """Authenticate the sole admin account using email & password."""
    email = (request.data.get("email") or "").strip().lower()
    password = request.data.get("password") or ""

    if not AdminAccount.objects.filter(email="chhayakantamaharan@gmail.com").exists():
        acc = AdminAccount(email="chhayakantamaharan@gmail.com")
        acc.set_password("Pappu@2003")
        acc.save()

    account = AdminAccount.objects.filter(email__iexact=email).first()
    if not account or not account.verify_password(password):
        return Response(
            {"detail": "Invalid email or password."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    token = ADMIN_SIGNER.sign(account.email)
    return Response({"token": token, "email": account.email})


@api_view(["GET"])
def cms_admin_me(request):
    """Check whether the current admin token is valid."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)
    return Response({"email": account.email})


@api_view(["POST"])
def cms_admin_change_password(request):
    """Allow the logged-in admin to update their password in NeonDB."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    current_password = request.data.get("current_password") or ""
    new_password = request.data.get("new_password") or ""

    if not account.verify_password(current_password):
        return Response(
            {"detail": "Current password is incorrect."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    if len(new_password) < 6:
        return Response(
            {"detail": "New password must be at least 6 characters long."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    account.set_password(new_password)
    account.save()
    return Response({"status": "updated", "message": "Password changed successfully."})


@api_view(["GET", "PUT"])
def cms_admin_update(request):
    """Read or update any section, theme, or image URL of PortfolioCMS."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    cms = _get_or_create_cms()
    if request.method == "GET":
        return Response(PortfolioCMSSerializer(cms).data)

    serializer = PortfolioCMSSerializer(cms, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def cms_admin_upload(request):
    """Upload a portrait, project screenshot, skill icon, or resume PDF to backend media."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)

    uploaded = request.FILES.get("file")
    if not uploaded:
        return Response({"detail": "No file provided."}, status=status.HTTP_400_BAD_REQUEST)

    ext = os.path.splitext(uploaded.name)[1].lower()
    if ext not in {".png", ".jpg", ".jpeg", ".webp", ".svg", ".pdf"}:
        return Response(
            {"detail": "Supported formats: PNG, JPG, WEBP, SVG, PDF."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    upload_dir = Path(settings.MEDIA_ROOT) / "uploads"
    upload_dir.mkdir(parents=True, exist_ok=True)
    filename = f"{uuid.uuid4().hex[:12]}{ext}"
    dest = upload_dir / filename
    with open(dest, "wb+") as out_f:
        for chunk in uploaded.chunks():
            out_f.write(chunk)

    absolute_url = request.build_absolute_uri(f"{settings.MEDIA_URL}uploads/{filename}")
    return Response({"url": absolute_url, "filename": filename}, status=status.HTTP_201_CREATED)


@api_view(["GET"])
def cms_admin_messages(request):
    """List all contact messages stored in NeonDB for the admin inbox."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)
    qs = ContactMessage.objects.all()
    return Response(ContactMessageSerializer(qs, many=True).data)


@api_view(["DELETE"])
def cms_admin_delete_message(request, message_id: int):
    """Delete a specific contact message from the admin inbox."""
    account = _require_admin(request)
    if not account:
        return Response({"detail": "Unauthorized"}, status=status.HTTP_401_UNAUTHORIZED)
    msg = get_object_or_404(ContactMessage, id=message_id)
    msg.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
