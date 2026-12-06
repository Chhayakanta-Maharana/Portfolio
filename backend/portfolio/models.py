"""Database models for Chhayakanta Maharana's 3D Japanese Town Portfolio."""
from django.contrib.auth.hashers import check_password, make_password
from django.db import models


class Profile(models.Model):
    """Owner profile, education, and social links."""

    name = models.CharField(max_length=120)
    handle = models.CharField(max_length=80)
    title = models.CharField(max_length=180)
    tagline = models.CharField(max_length=255)
    location = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    summary = models.TextField()
    university = models.CharField(max_length=200)
    degree = models.CharField(max_length=200)
    cgpa = models.CharField(max_length=30)
    graduation_period = models.CharField(max_length=80)
    github_url = models.URLField()
    linkedin_url = models.URLField()
    leetcode_url = models.URLField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return self.name


class Building(models.Model):
    """Interactive building, store, restaurant, or landmark in the 3D town."""

    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=120)
    japanese_name = models.CharField(max_length=120)
    district = models.CharField(max_length=120)
    category = models.CharField(max_length=50)
    subtitle = models.CharField(max_length=200)
    description = models.TextField()
    interior_theme = models.CharField(max_length=50)
    npc_name = models.CharField(max_length=100)
    npc_role = models.CharField(max_length=120)
    npc_greeting = models.TextField()
    accent_color = models.CharField(max_length=20, default="#f97316")
    icon_name = models.CharField(max_length=40, default="store")
    position_x = models.FloatField()
    position_y = models.FloatField()
    position_z = models.FloatField()
    door_x = models.FloatField()
    door_z = models.FloatField()
    camera_x = models.FloatField()
    camera_y = models.FloatField()
    camera_z = models.FloatField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return f"{self.name} ({self.japanese_name})"


class Experience(models.Model):
    """Internship and professional experience hosted inside a town building."""

    building = models.ForeignKey(
        Building,
        related_name="experiences",
        on_delete=models.CASCADE,
    )
    company = models.CharField(max_length=160)
    role = models.CharField(max_length=160)
    period = models.CharField(max_length=100)
    location_type = models.CharField(max_length=60)
    summary = models.TextField()
    highlights = models.JSONField(default=list)
    tech_stack = models.JSONField(default=list)
    links = models.JSONField(default=list)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return f"{self.role} @ {self.company}"


class Project(models.Model):
    """Software, AI/ML, or systems project displayed inside a town building."""

    building = models.ForeignKey(
        Building,
        related_name="projects",
        on_delete=models.CASCADE,
    )
    title = models.CharField(max_length=180)
    period = models.CharField(max_length=80, blank=True)
    category = models.CharField(max_length=80)
    summary = models.TextField()
    highlights = models.JSONField(default=list)
    tech_stack = models.JSONField(default=list)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.title


class SkillCategory(models.Model):
    """Grouped technical skills."""

    name = models.CharField(max_length=100)
    japanese_label = models.CharField(max_length=100)
    skills = models.JSONField(default=list)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.name


class Achievement(models.Model):
    """Honors, hackathon placements, and academic milestones."""

    building = models.ForeignKey(
        Building,
        related_name="achievements",
        on_delete=models.CASCADE,
    )
    title = models.CharField(max_length=180)
    organization = models.CharField(max_length=160)
    date = models.CharField(max_length=80)
    badge = models.CharField(max_length=80)
    description = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return self.title


class TownNPC(models.Model):
    """Clickable 3D villager/person who walks in different directions toward shops/buildings."""

    slug = models.SlugField(unique=True)
    name = models.CharField(max_length=100)
    japanese_title = models.CharField(max_length=100)
    role = models.CharField(max_length=120)
    outfit_color = models.CharField(max_length=20)
    accent_color = models.CharField(max_length=20)
    hair_color = models.CharField(max_length=20)
    start_x = models.FloatField()
    start_z = models.FloatField()
    patrol_routes = models.JSONField(default=list)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self) -> str:
        return f"{self.name} ({self.role})"


class ContactMessage(models.Model):
    """Visitor/recruiter message submitted from a town building or contact shrine."""

    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=180, blank=True)
    message = models.TextField()
    building_context = models.CharField(max_length=120, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} - {self.subject or 'Town Message'}"


class AdminAccount(models.Model):
    """Single-owner password-protected admin credentials for the portfolio CMS."""

    email = models.EmailField(unique=True)
    password_hash = models.CharField(max_length=255)
    updated_at = models.DateTimeField(auto_now=True)

    def set_password(self, raw_password: str) -> None:
        self.password_hash = make_password(raw_password)

    def verify_password(self, raw_password: str) -> bool:
        return check_password(raw_password, self.password_hash)

    def __str__(self) -> str:
        return self.email


class PortfolioCMS(models.Model):
    """Complete editable CMS content, theme, and images for the portfolio site."""

    theme_id = models.CharField(max_length=40, default="monochrome")
    logo_letter = models.CharField(max_length=8, default="C")

    hero_greeting = models.CharField(max_length=80, default="Hi, I am")
    hero_name = models.CharField(max_length=140, default="Chhayakanta Maharana")
    hero_subtitle = models.CharField(
        max_length=200, default="Full-Stack & AI/ML Engineer / B.Tech CSE"
    )
    portrait_url = models.CharField(
        max_length=500, default="/images/chhayakanta-portrait.png"
    )
    resume_url = models.CharField(
        max_length=500, default="/Chhayakanta_Resume.pdf"
    )

    email = models.EmailField(default="chhayakantamaharan@gmail.com")
    github_url = models.URLField(default="https://github.com/Chhayakanta-Maharana")
    linkedin_url = models.URLField(
        default="https://www.linkedin.com/in/chhayakanta-maharana/"
    )
    leetcode_url = models.URLField(
        blank=True, default="https://leetcode.com/u/EnoRtIkHnu/"
    )

    spotlight_title = models.CharField(
        max_length=160, default="ENGINEERING & AI IMPACT"
    )
    spotlight_body = models.TextField(default="")
    spotlight_cta = models.CharField(max_length=60, default="READ MORE")

    about_title = models.CharField(max_length=100, default="ABOUT ME")
    about_body = models.TextField(default="")
    about_cta = models.CharField(max_length=60, default="EXPLORE")

    pillars = models.JSONField(default=list)
    skill_groups = models.JSONField(default=list)
    projects = models.JSONField(default=list)
    experiences = models.JSONField(default=list)
    hackathons = models.JSONField(default=list)
    custom_sections = models.JSONField(default=list)

    contact_title = models.CharField(max_length=100, default="CONTACT")
    contact_intro = models.TextField(default="")

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return f"Portfolio CMS ({self.theme_id})"
