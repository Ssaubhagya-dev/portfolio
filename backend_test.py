import requests
import unittest
import json
import os
import tempfile
from pathlib import Path

# Use the public endpoint from the frontend .env file
BACKEND_URL = "https://2d5d84ff-12d9-4598-b5c5-d86a4168ae2b.preview.emergentagent.com"
API_URL = f"{BACKEND_URL}/api"

class DesignPortfolioAPITest(unittest.TestCase):
    """Test suite for the Design Portfolio API"""

    def setUp(self):
        """Set up test data"""
        self.profile_data = {
            "name": "Test Engineer",
            "tagline": "Mechanical Design Engineer specializing in CAD/CAM systems",
            "bio": "Experienced design engineer with a passion for creating precise mechanical systems.",
            "education": "Bachelor of Engineering in Mechanical Engineering",
            "specializations": ["CAD Design", "GD&T", "DFM", "ISO Standards"],
            "email": "test@example.com",
            "linkedin": "https://linkedin.com/in/test-engineer"
        }
        
        self.project_data = {
            "title": "Test Project",
            "description": "A test project for API testing",
            "role": "Lead Design Engineer",
            "tools_used": ["SolidWorks", "Python", "FEA"],
            "summary": "This is a test project to verify API functionality",
            "process": "Followed standard design process with iterative prototyping",
            "result": "Successfully completed the design with all requirements met",
            "standards": "ISO 2768, ASME Y14.5"
        }
        
        self.skill_data = {
            "category": "CAD Software",
            "name": "SolidWorks",
            "proficiency": "Expert"
        }
        
        # Create a temporary test image file
        self.test_image = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
        self.test_image.write(b"Test image content")
        self.test_image.close()
        
        # Create a temporary test PDF file
        self.test_pdf = tempfile.NamedTemporaryFile(suffix=".pdf", delete=False)
        self.test_pdf.write(b"%PDF-1.4\nTest PDF content")
        self.test_pdf.close()
        
        # GUI project test data
        self.gui_project_data = {
            "title": "Test GUI Project",
            "description": "A test GUI modelling project for API testing"
        }
        
        # Store created resources for cleanup
        self.created_resources = {
            "projects": [],
            "gui_projects": [],
            "skills": []
        }

    def tearDown(self):
        """Clean up test data"""
        # Delete test files
        if hasattr(self, 'test_image') and os.path.exists(self.test_image.name):
            os.unlink(self.test_image.name)
        
        if hasattr(self, 'test_pdf') and os.path.exists(self.test_pdf.name):
            os.unlink(self.test_pdf.name)
        
        # Clean up created resources
        for project_id in self.created_resources["projects"]:
            requests.delete(f"{API_URL}/projects/{project_id}")
        
        for gui_project_id in self.created_resources["gui_projects"]:
            requests.delete(f"{API_URL}/gui-projects/{gui_project_id}")
        
        for skill_id in self.created_resources["skills"]:
            requests.delete(f"{API_URL}/skills/{skill_id}")

    def test_01_api_root(self):
        """Test the API root endpoint"""
        response = requests.get(f"{API_URL}/")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("message", data)
        print("✅ API root endpoint test passed")

    def test_02_profile_crud(self):
        """Test profile CRUD operations"""
        # Create profile
        response = requests.post(f"{API_URL}/profile", json=self.profile_data)
        self.assertEqual(response.status_code, 200)
        created_profile = response.json()
        self.assertEqual(created_profile["name"], self.profile_data["name"])
        print("✅ Profile creation test passed")
        
        # Get profile
        response = requests.get(f"{API_URL}/profile")
        self.assertEqual(response.status_code, 200)
        retrieved_profile = response.json()
        self.assertEqual(retrieved_profile["name"], self.profile_data["name"])
        print("✅ Profile retrieval test passed")
        
        # Update profile
        updated_data = self.profile_data.copy()
        updated_data["name"] = "Updated Test Engineer"
        response = requests.put(f"{API_URL}/profile", json=updated_data)
        self.assertEqual(response.status_code, 200)
        updated_profile = response.json()
        self.assertEqual(updated_profile["name"], "Updated Test Engineer")
        print("✅ Profile update test passed")

    def test_03_project_crud(self):
        """Test project CRUD operations"""
        # Create project
        response = requests.post(f"{API_URL}/projects", json=self.project_data)
        self.assertEqual(response.status_code, 200)
        created_project = response.json()
        self.assertEqual(created_project["title"], self.project_data["title"])
        project_id = created_project["id"]
        self.created_resources["projects"].append(project_id)
        print("✅ Project creation test passed")
        
        # Get all projects
        response = requests.get(f"{API_URL}/projects")
        self.assertEqual(response.status_code, 200)
        projects = response.json()
        self.assertIsInstance(projects, list)
        self.assertTrue(any(p["id"] == project_id for p in projects))
        print("✅ Projects retrieval test passed")
        
        # Get specific project
        response = requests.get(f"{API_URL}/projects/{project_id}")
        self.assertEqual(response.status_code, 200)
        retrieved_project = response.json()
        self.assertEqual(retrieved_project["id"], project_id)
        print("✅ Project retrieval by ID test passed")
        
        # Update project
        update_data = {"title": "Updated Test Project"}
        response = requests.put(f"{API_URL}/projects/{project_id}", json=update_data)
        self.assertEqual(response.status_code, 200)
        updated_project = response.json()
        self.assertEqual(updated_project["title"], "Updated Test Project")
        print("✅ Project update test passed")
        
        # Delete project
        response = requests.delete(f"{API_URL}/projects/{project_id}")
        self.assertEqual(response.status_code, 200)
        self.created_resources["projects"].remove(project_id)
        print("✅ Project deletion test passed")
        
        # Verify deletion
        response = requests.get(f"{API_URL}/projects/{project_id}")
        self.assertEqual(response.status_code, 404)
        print("✅ Project deletion verification test passed")

    def test_04_skills_crud(self):
        """Test skills CRUD operations"""
        # Create skill
        response = requests.post(f"{API_URL}/skills", json=self.skill_data)
        self.assertEqual(response.status_code, 200)
        created_skill = response.json()
        self.assertEqual(created_skill["name"], self.skill_data["name"])
        skill_id = created_skill["id"]
        self.created_resources["skills"].append(skill_id)
        print("✅ Skill creation test passed")
        
        # Get all skills
        response = requests.get(f"{API_URL}/skills")
        self.assertEqual(response.status_code, 200)
        skills = response.json()
        self.assertIsInstance(skills, list)
        self.assertTrue(any(s["id"] == skill_id for s in skills))
        print("✅ Skills retrieval test passed")
        
        # Delete skill
        response = requests.delete(f"{API_URL}/skills/{skill_id}")
        self.assertEqual(response.status_code, 200)
        self.created_resources["skills"].remove(skill_id)
        print("✅ Skill deletion test passed")

    # File upload test enabled after fixing directory creation issue
    def test_05_file_uploads(self):
        """Test file upload functionality"""
        # Create a project for file uploads
        response = requests.post(f"{API_URL}/projects", json=self.project_data)
        self.assertEqual(response.status_code, 200)
        project_id = response.json()["id"]
        self.created_resources["projects"].append(project_id)
        
        # Test profile photo upload
        with open(self.test_image.name, 'rb') as f:
            files = {'file': ('test_image.jpg', f, 'image/jpeg')}
            response = requests.post(f"{API_URL}/profile/photo", files=files)
            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertIn("photo_url", data)
            print("✅ Profile photo upload test passed")
        
        # Test resume upload
        with open(self.test_pdf.name, 'rb') as f:
            files = {'file': ('test_resume.pdf', f, 'application/pdf')}
            response = requests.post(f"{API_URL}/profile/resume", files=files)
            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertIn("resume_url", data)
            print("✅ Resume upload test passed")
        
        # Test project image upload
        with open(self.test_image.name, 'rb') as f:
            files = {'file': ('test_project_image.jpg', f, 'image/jpeg')}
            response = requests.post(f"{API_URL}/projects/{project_id}/images", files=files)
            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertIn("image_url", data)
            print("✅ Project image upload test passed")
        
        # Test project file upload
        with open(self.test_pdf.name, 'rb') as f:
            files = {'file': ('test_project_file.pdf', f, 'application/pdf')}
            response = requests.post(f"{API_URL}/projects/{project_id}/files", files=files)
            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertIn("file_url", data)
            print("✅ Project file upload test passed")

    def test_06_gui_project_crud(self):
        """Test GUI project CRUD operations"""
        # Create GUI project
        response = requests.post(f"{API_URL}/gui-projects", json=self.gui_project_data)
        self.assertEqual(response.status_code, 200)
        created_project = response.json()
        self.assertEqual(created_project["title"], self.gui_project_data["title"])
        project_id = created_project["id"]
        self.created_resources["gui_projects"].append(project_id)
        print("✅ GUI project creation test passed")
        
        # Get all GUI projects
        response = requests.get(f"{API_URL}/gui-projects")
        self.assertEqual(response.status_code, 200)
        projects = response.json()
        self.assertIsInstance(projects, list)
        self.assertTrue(any(p["id"] == project_id for p in projects))
        print("✅ GUI projects retrieval test passed")
        
        # Get specific GUI project
        response = requests.get(f"{API_URL}/gui-projects/{project_id}")
        self.assertEqual(response.status_code, 200)
        retrieved_project = response.json()
        self.assertEqual(retrieved_project["id"], project_id)
        print("✅ GUI project retrieval by ID test passed")
        
        # Update GUI project
        update_data = {"title": "Updated Test GUI Project"}
        response = requests.put(f"{API_URL}/gui-projects/{project_id}", json=update_data)
        self.assertEqual(response.status_code, 200)
        updated_project = response.json()
        self.assertEqual(updated_project["title"], "Updated Test GUI Project")
        print("✅ GUI project update test passed")
        
        # Delete GUI project
        response = requests.delete(f"{API_URL}/gui-projects/{project_id}")
        self.assertEqual(response.status_code, 200)
        self.created_resources["gui_projects"].remove(project_id)
        print("✅ GUI project deletion test passed")
        
        # Verify deletion
        response = requests.get(f"{API_URL}/gui-projects/{project_id}")
        self.assertEqual(response.status_code, 404)
        print("✅ GUI project deletion verification test passed")

    def test_07_gui_project_media_uploads(self):
        """Test GUI project media upload functionality"""
        # Create a GUI project for media uploads
        response = requests.post(f"{API_URL}/gui-projects", json=self.gui_project_data)
        self.assertEqual(response.status_code, 200)
        project_id = response.json()["id"]
        self.created_resources["gui_projects"].append(project_id)
        
        # Test GUI project image upload
        with open(self.test_image.name, 'rb') as f:
            files = {'file': ('test_gui_image.jpg', f, 'image/jpeg')}
            response = requests.post(f"{API_URL}/gui-projects/{project_id}/images", files=files)
            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertIn("image_url", data)
            print("✅ GUI project image upload test passed")
        
        # Create a temporary test video file
        test_video = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
        test_video.write(b"Test video content")
        test_video.close()
        
        try:
            # Test GUI project video upload
            with open(test_video.name, 'rb') as f:
                files = {'file': ('test_gui_video.mp4', f, 'video/mp4')}
                response = requests.post(f"{API_URL}/gui-projects/{project_id}/videos", files=files)
                self.assertEqual(response.status_code, 200)
                data = response.json()
                self.assertIn("video_url", data)
                print("✅ GUI project video upload test passed")
        finally:
            # Clean up test video file
            if os.path.exists(test_video.name):
                os.unlink(test_video.name)
        
        # Verify the project now has media files
        response = requests.get(f"{API_URL}/gui-projects/{project_id}")
        self.assertEqual(response.status_code, 200)
        project = response.json()
        self.assertTrue(len(project["images"]) > 0)
        self.assertTrue(len(project["videos"]) > 0)
        print("✅ GUI project media verification test passed")

def test_gui_project_creation_specific():
    """Test specifically the GUI project creation functionality"""
    print("\n🔍 Testing GUI Project Creation Specifically")
    
    # Test data for GUI project
    gui_project_data = {
        "title": "Test GUI Project",
        "description": "A comprehensive GUI modelling project for testing media upload functionality"
    }
    
    # Create GUI project
    response = requests.post(f"{API_URL}/gui-projects", json=gui_project_data)
    print(f"Response status code: {response.status_code}")
    print(f"Response body: {response.text}")
    
    if response.status_code == 200:
        created_project = response.json()
        project_id = created_project["id"]
        
        # Verify all fields were saved correctly
        for key, value in gui_project_data.items():
            if key in created_project:
                if created_project[key] == value:
                    print(f"✅ Field '{key}' saved correctly: {value}")
                else:
                    print(f"❌ Field '{key}' not saved correctly. Expected: {value}, Got: {created_project[key]}")
        
        # Verify project appears in the list
        list_response = requests.get(f"{API_URL}/gui-projects")
        if list_response.status_code == 200:
            projects = list_response.json()
            if any(p["id"] == project_id for p in projects):
                print("✅ GUI project appears in the projects list")
            else:
                print("❌ GUI project does not appear in the projects list")
        
        # Test image upload
        print("\n📸 Testing Image Upload")
        test_image = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
        test_image.write(b"Test image content for GUI project")
        test_image.close()
        
        try:
            with open(test_image.name, 'rb') as f:
                files = {'file': ('test_gui_image.jpg', f, 'image/jpeg')}
                upload_response = requests.post(f"{API_URL}/gui-projects/{project_id}/images", files=files)
                print(f"Image upload status: {upload_response.status_code}")
                if upload_response.status_code == 200:
                    upload_data = upload_response.json()
                    print(f"✅ Image uploaded successfully: {upload_data.get('image_url')}")
                else:
                    print(f"❌ Image upload failed: {upload_response.text}")
        finally:
            os.unlink(test_image.name)
        
        # Test video upload
        print("\n🎥 Testing Video Upload")
        test_video = tempfile.NamedTemporaryFile(suffix=".mp4", delete=False)
        test_video.write(b"Test video content for GUI project")
        test_video.close()
        
        try:
            with open(test_video.name, 'rb') as f:
                files = {'file': ('test_gui_video.mp4', f, 'video/mp4')}
                upload_response = requests.post(f"{API_URL}/gui-projects/{project_id}/videos", files=files)
                print(f"Video upload status: {upload_response.status_code}")
                if upload_response.status_code == 200:
                    upload_data = upload_response.json()
                    print(f"✅ Video uploaded successfully: {upload_data.get('video_url')}")
                else:
                    print(f"❌ Video upload failed: {upload_response.text}")
        finally:
            os.unlink(test_video.name)
        
        # Verify project has media files
        print("\n🔍 Verifying Media Files")
        verify_response = requests.get(f"{API_URL}/gui-projects/{project_id}")
        if verify_response.status_code == 200:
            project = verify_response.json()
            print(f"✅ Project has {len(project.get('images', []))} images")
            print(f"✅ Project has {len(project.get('videos', []))} videos")
            
            # Print the media URLs for verification
            for i, image_url in enumerate(project.get('images', [])):
                print(f"  Image {i+1}: {image_url}")
            for i, video_url in enumerate(project.get('videos', [])):
                print(f"  Video {i+1}: {video_url}")
        
        # Clean up - delete the project
        delete_response = requests.delete(f"{API_URL}/gui-projects/{project_id}")
        if delete_response.status_code == 200:
            print("✅ GUI project successfully deleted")
        else:
            print(f"❌ Failed to delete GUI project: {delete_response.status_code}")
    else:
        print(f"❌ Failed to create GUI project: {response.status_code}")
        print(f"Error details: {response.text}")

def test_06_project_creation_specific():
    """Test specifically the project creation functionality"""
    print("\n🔍 Testing Project Creation Specifically")
    
    # Test data for CAD project
    cad_project_data = {
        "title": "Sample CAD Project",
        "description": "A detailed CAD project for testing",
        "role": "Lead Engineer",
        "tools_used": ["CadQuery", "Python", "SolidWorks"],
        "summary": "A test project for the portfolio",
        "process": "Used parametric design principles",
        "result": "Successfully created the design",
        "standards": "ISO 2768"
    }
    
    # Create project
    response = requests.post(f"{API_URL}/projects", json=cad_project_data)
    print(f"Response status code: {response.status_code}")
    print(f"Response body: {response.text}")
    
    if response.status_code == 200:
        created_project = response.json()
        project_id = created_project["id"]
        
        # Verify all fields were saved correctly
        for key, value in cad_project_data.items():
            if key in created_project:
                if created_project[key] == value:
                    print(f"✅ Field '{key}' saved correctly: {value}")
                else:
                    print(f"❌ Field '{key}' not saved correctly. Expected: {value}, Got: {created_project[key]}")
        
        # Verify project appears in the list
        list_response = requests.get(f"{API_URL}/projects")
        if list_response.status_code == 200:
            projects = list_response.json()
            if any(p["id"] == project_id for p in projects):
                print("✅ Project appears in the projects list")
            else:
                print("❌ Project does not appear in the projects list")
        
        # Clean up - delete the project
        delete_response = requests.delete(f"{API_URL}/projects/{project_id}")
        if delete_response.status_code == 200:
            print("✅ Project successfully deleted")
        else:
            print(f"❌ Failed to delete project: {delete_response.status_code}")
    else:
        print(f"❌ Failed to create project: {response.status_code}")
        print(f"Error details: {response.text}")

if __name__ == "__main__":
    print("🧪 Starting Design Portfolio API Tests")
    print("=" * 60)
    
    # Test GUI project functionality specifically
    test_gui_project_creation_specific()
    
    print("\n" + "=" * 60)
    
    # Test regular project functionality
    test_06_project_creation_specific()
    
    print("\n" + "=" * 60)
    print("🏁 API Testing Complete")
    
    # Uncomment to run full test suite
    # unittest.main(verbosity=2)