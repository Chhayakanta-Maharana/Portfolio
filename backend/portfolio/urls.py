"""URL routing for the Portfolio & Konoha API."""
from django.urls import path
from . import views

urlpatterns = [
    path("town/", views.town_bootstrap, name="town-bootstrap"),
    path("profile/", views.profile_detail, name="profile-detail"),
    path("buildings/", views.building_list, name="building-list"),
    path("buildings/<slug:slug>/", views.building_detail, name="building-detail"),
    path("projects/", views.project_list, name="project-list"),
    path("experiences/", views.experience_list, name="experience-list"),
    path("achievements/", views.achievement_list, name="achievement-list"),
    path("npcs/", views.npc_list, name="npc-list"),
    path("contact/", views.contact_messages, name="contact-messages"),
    path("resume/", views.resume_download, name="resume-download"),
    # CMS & Protected Admin Endpoints
    path("cms/", views.cms_public, name="cms-public"),
    path("cms-admin/login/", views.cms_admin_login, name="cms-admin-login"),
    path("cms-admin/me/", views.cms_admin_me, name="cms-admin-me"),
    path(
        "cms-admin/change-password/",
        views.cms_admin_change_password,
        name="cms-admin-change-password",
    ),
    path("cms-admin/cms/", views.cms_admin_update, name="cms-admin-update"),
    path("cms-admin/upload/", views.cms_admin_upload, name="cms-admin-upload"),
    path("cms-admin/messages/", views.cms_admin_messages, name="cms-admin-messages"),
    path(
        "cms-admin/messages/<int:message_id>/",
        views.cms_admin_delete_message,
        name="cms-admin-delete-message",
    ),
]
