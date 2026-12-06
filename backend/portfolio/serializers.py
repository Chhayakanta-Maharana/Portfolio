"""DRF serializers for the Konoha Town Portfolio API."""
from rest_framework import serializers
from .models import (
    Achievement,
    Building,
    ContactMessage,
    Experience,
    PortfolioCMS,
    Profile,
    Project,
    SkillCategory,
    TownNPC,
)


class ExperienceSerializer(serializers.ModelSerializer):
    """Serialize internship/experience records."""

    class Meta:
        model = Experience
        fields = [
            "id",
            "company",
            "role",
            "period",
            "location_type",
            "summary",
            "highlights",
            "tech_stack",
            "links",
            "order",
        ]


class ProjectSerializer(serializers.ModelSerializer):
    """Serialize project records."""

    class Meta:
        model = Project
        fields = [
            "id",
            "title",
            "period",
            "category",
            "summary",
            "highlights",
            "tech_stack",
            "github_url",
            "live_url",
            "featured",
            "order",
        ]


class AchievementSerializer(serializers.ModelSerializer):
    """Serialize awards and achievements."""

    class Meta:
        model = Achievement
        fields = [
            "id",
            "title",
            "organization",
            "date",
            "badge",
            "description",
            "order",
        ]


class BuildingSerializer(serializers.ModelSerializer):
    """Serialize a town building along with its hosted projects, internships, and honors."""

    experiences = ExperienceSerializer(many=True, read_only=True)
    projects = ProjectSerializer(many=True, read_only=True)
    achievements = AchievementSerializer(many=True, read_only=True)

    class Meta:
        model = Building
        fields = [
            "id",
            "slug",
            "name",
            "japanese_name",
            "district",
            "category",
            "subtitle",
            "description",
            "interior_theme",
            "npc_name",
            "npc_role",
            "npc_greeting",
            "accent_color",
            "icon_name",
            "position_x",
            "position_y",
            "position_z",
            "door_x",
            "door_z",
            "camera_x",
            "camera_y",
            "camera_z",
            "order",
            "experiences",
            "projects",
            "achievements",
        ]


class SkillCategorySerializer(serializers.ModelSerializer):
    """Serialize categorized skills."""

    class Meta:
        model = SkillCategory
        fields = ["id", "name", "japanese_label", "skills", "order"]


class ProfileSerializer(serializers.ModelSerializer):
    """Serialize Chhayakanta's profile."""

    class Meta:
        model = Profile
        fields = [
            "id",
            "name",
            "handle",
            "title",
            "tagline",
            "location",
            "email",
            "phone",
            "summary",
            "university",
            "degree",
            "cgpa",
            "graduation_period",
            "github_url",
            "linkedin_url",
            "leetcode_url",
        ]


class TownNPCSerializer(serializers.ModelSerializer):
    """Serialize clickable town villagers and their directional building routes."""

    class Meta:
        model = TownNPC
        fields = [
            "id",
            "slug",
            "name",
            "japanese_title",
            "role",
            "outfit_color",
            "accent_color",
            "hair_color",
            "start_x",
            "start_z",
            "patrol_routes",
            "order",
        ]


class PortfolioCMSSerializer(serializers.ModelSerializer):
    """Serialize the complete editable Portfolio CMS configuration."""

    class Meta:
        model = PortfolioCMS
        fields = [
            "id",
            "theme_id",
            "logo_letter",
            "hero_greeting",
            "hero_name",
            "hero_subtitle",
            "portrait_url",
            "resume_url",
            "email",
            "github_url",
            "linkedin_url",
            "leetcode_url",
            "spotlight_title",
            "spotlight_body",
            "spotlight_cta",
            "about_title",
            "about_body",
            "about_cta",
            "pillars",
            "skill_groups",
            "projects",
            "experiences",
            "hackathons",
            "custom_sections",
            "contact_title",
            "contact_intro",
            "updated_at",
        ]
        read_only_fields = ["id", "updated_at"]


class ContactMessageSerializer(serializers.ModelSerializer):
    """Serialize visitor contact messages."""

    class Meta:
        model = ContactMessage
        fields = [
            "id",
            "name",
            "email",
            "subject",
            "message",
            "building_context",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]
