"""Django Admin registration for managing the 3D Japanese Town Portfolio."""
from django.contrib import admin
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


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "title", "email", "university", "cgpa")


@admin.register(Building)
class BuildingAdmin(admin.ModelAdmin):
    list_display = ("name", "japanese_name", "category", "district", "npc_name", "order")
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("order",)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("company", "role", "period", "location_type", "building")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "period", "building", "featured")
    list_filter = ("featured", "category", "building")


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "japanese_label", "order")


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ("title", "organization", "date", "badge", "building")


@admin.register(TownNPC)
class TownNPCAdmin(admin.ModelAdmin):
    list_display = ("name", "japanese_title", "role", "start_x", "start_z", "order")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "building_context", "created_at")
    readonly_fields = ("created_at",)


@admin.register(AdminAccount)
class AdminAccountAdmin(admin.ModelAdmin):
    list_display = ("email", "updated_at")


@admin.register(PortfolioCMS)
class PortfolioCMSAdmin(admin.ModelAdmin):
    list_display = ("hero_name", "theme_id", "updated_at")
