from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient


class PortfolioAPITests(TestCase):
    """Verify seeded portfolio, CMS, admin auth, and contact submission."""

    @classmethod
    def setUpTestData(cls):
        call_command("seed_portfolio")

    def setUp(self):
        self.client = APIClient()

    def test_town_bootstrap_returns_all_entities(self):
        res = self.client.get("/api/town/")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["profile"]["name"], "Chhayakanta Maharana")
        self.assertEqual(data["stats"]["buildings_count"], 8)

    def test_public_cms_endpoint(self):
        res = self.client.get("/api/cms/")
        self.assertEqual(res.status_code, 200)
        data = res.json()
        self.assertEqual(data["theme_id"], "monochrome")
        self.assertEqual(data["hero_name"], "Chhayakanta Maharana")

    def test_admin_auth_and_cms_update(self):
        # Wrong password rejected
        bad = self.client.post(
            "/api/cms-admin/login/",
            {"email": "chhayakantamaharan@gmail.com", "password": "wrong"},
            format="json",
        )
        self.assertEqual(bad.status_code, 401)

        # Valid login returns token
        ok = self.client.post(
            "/api/cms-admin/login/",
            {"email": "chhayakantamaharan@gmail.com", "password": "Pappu@2003"},
            format="json",
        )
        self.assertEqual(ok.status_code, 200)
        token = ok.json()["token"]

        # Unauthenticated update blocked
        unauth = self.client.put("/api/cms-admin/cms/", {"theme_id": "navy"}, format="json")
        self.assertEqual(unauth.status_code, 401)

        # Authenticated theme switch succeeds
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        upd = self.client.put("/api/cms-admin/cms/", {"theme_id": "navy"}, format="json")
        self.assertEqual(upd.status_code, 200)
        self.assertEqual(upd.json()["theme_id"], "navy")

    def test_contact_message_creation(self):
        res = self.client.post(
            "/api/contact/",
            {
                "name": "Recruiter",
                "email": "recruiter@example.com",
                "subject": "Full-Stack Role",
                "message": "Loved the portfolio!",
                "building_context": "Editorial Portfolio",
            },
            format="json",
        )
        self.assertEqual(res.status_code, 201)
        self.assertEqual(res.json()["status"], "sent")

    def test_resume_endpoint_serves_pdf(self):
        res = self.client.get("/api/resume/")
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res["Content-Type"], "application/pdf")
        res.close()
