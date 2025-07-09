import requests
import os
import sys
import tempfile
from pathlib import Path

# Use the public endpoint from the frontend .env file
BACKEND_URL = "https://2d5d84ff-12d9-4598-b5c5-d86a4168ae2b.preview.emergentagent.com"
API_URL = f"{BACKEND_URL}/api"

def test_direct_file_access(file_path):
    """Test direct file access to an uploaded file"""
    url = f"{BACKEND_URL}/api{file_path}"
    print(f"\n🔍 Testing direct file access: {url}")
    
    try:
        response = requests.get(url)
        if response.status_code == 200:
            print(f"✅ Passed - File accessible at {url}")
            return True
        else:
            print(f"❌ Failed - Status: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Failed - Error: {str(e)}")
        return False

def test_uploads_directory_access():
    """Test if the uploads directory is accessible"""
    print("\n🔍 Testing uploads directory access")
    
    # Try accessing the uploads directory
    url = f"{API_URL}/uploads"
    try:
        response = requests.get(url)
        print(f"Status code: {response.status_code}")
        print(f"Response: {response.text[:100]}...")
        
        if response.status_code == 200:
            print("✅ Uploads directory is accessible")
            return True
        else:
            print("❌ Uploads directory is not accessible")
            return False
    except Exception as e:
        print(f"❌ Error accessing uploads directory: {str(e)}")
        return False

def create_test_profile():
    """Create a test profile for file upload testing"""
    profile_data = {
        "name": "Test Engineer",
        "tagline": "I design and test mechanical systems",
        "bio": "This is a test profile for file upload testing.",
        "education": "Bachelor of Engineering",
        "specializations": ["Testing", "API", "Automation"],
        "email": "test@example.com",
        "linkedin": "https://linkedin.com/in/test-profile"
    }
    
    print("\n🔍 Creating test profile")
    response = requests.put(f"{API_URL}/profile", json=profile_data)
    
    if response.status_code == 200:
        print("✅ Test profile created successfully")
        return True
    else:
        print(f"❌ Failed to create test profile: {response.status_code}")
        return False

def create_test_project():
    """Create a test project for file upload testing"""
    project_data = {
        "title": "Test Project for File Uploads",
        "description": "This is a test project for file upload testing.",
        "role": "Test Engineer",
        "tools_used": ["Python", "FastAPI", "Testing"],
        "summary": "A project created for testing file uploads.",
        "process": "Created via API for testing purposes.",
        "result": "Successful test project creation.",
        "standards": "Test Standards"
    }
    
    print("\n🔍 Creating test project")
    response = requests.post(f"{API_URL}/projects", json=project_data)
    
    if response.status_code == 200:
        project_id = response.json()["id"]
        print(f"✅ Test project created successfully with ID: {project_id}")
        return project_id
    else:
        print(f"❌ Failed to create test project: {response.status_code}")
        return None

def test_profile_photo_upload():
    """Test profile photo upload and access"""
    # Create a temporary test image
    with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as temp_file:
        temp_file_path = temp_file.name
        # Write a simple PNG header
        temp_file.write(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDAT\x08\xd7c\xf8\xff\xff?\x00\x05\xfe\x02\xfe\xdc\xccY\xe7\x00\x00\x00\x00IEND\xaeB`\x82')
    
    try:
        print("\n🔍 Testing profile photo upload")
        with open(temp_file_path, 'rb') as f:
            files = {'file': ('test_profile.png', f, 'image/png')}
            response = requests.post(f"{API_URL}/profile/photo", files=files)
            
            if response.status_code == 200:
                data = response.json()
                photo_url = data.get("photo_url")
                print(f"✅ Profile photo uploaded successfully: {photo_url}")
                
                # Test direct access to the uploaded file
                file_accessible = test_direct_file_access(photo_url)
                return photo_url if file_accessible else None
            else:
                print(f"❌ Failed to upload profile photo: {response.status_code}")
                print(f"Response: {response.text}")
                return None
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

def test_resume_upload():
    """Test resume upload and access"""
    # Create a temporary PDF file
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as temp_file:
        temp_file_path = temp_file.name
        # Write a simple PDF header
        temp_file.write(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n2 0 obj\n<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n3 0 obj\n<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R/Resources<<>>>>\nendobj\nxref\n0 4\n0000000000 65535 f\n0000000015 00000 n\n0000000060 00000 n\n0000000111 00000 n\ntrailer\n<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF\n')
    
    try:
        print("\n🔍 Testing resume upload")
        with open(temp_file_path, 'rb') as f:
            files = {'file': ('test_resume.pdf', f, 'application/pdf')}
            response = requests.post(f"{API_URL}/profile/resume", files=files)
            
            if response.status_code == 200:
                data = response.json()
                resume_url = data.get("resume_url")
                print(f"✅ Resume uploaded successfully: {resume_url}")
                
                # Test direct access to the uploaded file
                file_accessible = test_direct_file_access(resume_url)
                return resume_url if file_accessible else None
            else:
                print(f"❌ Failed to upload resume: {response.status_code}")
                print(f"Response: {response.text}")
                return None
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

def test_project_image_upload(project_id):
    """Test project image upload and access"""
    if not project_id:
        print("❌ No project ID available for image upload test")
        return None
        
    # Create a temporary test image
    with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as temp_file:
        temp_file_path = temp_file.name
        # Write a simple PNG header
        temp_file.write(b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDAT\x08\xd7c\xf8\xff\xff?\x00\x05\xfe\x02\xfe\xdc\xccY\xe7\x00\x00\x00\x00IEND\xaeB`\x82')
    
    try:
        print(f"\n🔍 Testing project image upload for project {project_id}")
        with open(temp_file_path, 'rb') as f:
            files = {'file': ('test_project_image.png', f, 'image/png')}
            response = requests.post(f"{API_URL}/projects/{project_id}/images", files=files)
            
            if response.status_code == 200:
                data = response.json()
                image_url = data.get("image_url")
                print(f"✅ Project image uploaded successfully: {image_url}")
                
                # Test direct access to the uploaded file
                file_accessible = test_direct_file_access(image_url)
                return image_url if file_accessible else None
            else:
                print(f"❌ Failed to upload project image: {response.status_code}")
                print(f"Response: {response.text}")
                return None
    finally:
        # Clean up the temporary file
        if os.path.exists(temp_file_path):
            os.unlink(temp_file_path)

def test_get_profile_with_files():
    """Test getting profile with photo and resume URLs"""
    print("\n🔍 Testing profile retrieval with files")
    response = requests.get(f"{API_URL}/profile")
    
    if response.status_code == 200:
        profile = response.json()
        print("✅ Profile retrieved successfully")
        
        if profile.get("photo"):
            print(f"Profile photo URL: {profile['photo']}")
            photo_accessible = test_direct_file_access(profile['photo'])
            if not photo_accessible:
                print("❌ Profile photo is not accessible")
                return False
        else:
            print("⚠️ No profile photo found")
        
        if profile.get("resume"):
            print(f"Resume URL: {profile['resume']}")
            resume_accessible = test_direct_file_access(profile['resume'])
            if not resume_accessible:
                print("❌ Resume is not accessible")
                return False
        else:
            print("⚠️ No resume found")
        
        return True
    else:
        print(f"❌ Failed to retrieve profile: {response.status_code}")
        return False

def test_get_projects_with_images():
    """Test getting projects with image URLs"""
    print("\n🔍 Testing projects retrieval with images")
    response = requests.get(f"{API_URL}/projects")
    
    if response.status_code == 200:
        projects = response.json()
        print(f"✅ Retrieved {len(projects)} projects")
        
        for project in projects:
            if project.get("images"):
                print(f"Project '{project['title']}' has {len(project['images'])} images")
                for image_url in project["images"]:
                    print(f"Image URL: {image_url}")
                    image_accessible = test_direct_file_access(image_url)
                    if not image_accessible:
                        print(f"❌ Project image is not accessible: {image_url}")
                        return False
            else:
                print(f"Project '{project['title']}' has no images")
        
        return True
    else:
        print(f"❌ Failed to retrieve projects: {response.status_code}")
        return False

def main():
    print("🧪 Starting File Upload and Display Tests")
    
    # Test uploads directory access
    uploads_accessible = test_uploads_directory_access()
    
    # Create test data
    profile_created = create_test_profile()
    project_id = create_test_project() if profile_created else None
    
    # Test file uploads
    photo_url = test_profile_photo_upload() if profile_created else None
    resume_url = test_resume_upload() if profile_created else None
    project_image_url = test_project_image_upload(project_id) if project_id else None
    
    # Test retrieving data with file URLs
    profile_files_accessible = test_get_profile_with_files()
    project_images_accessible = test_get_projects_with_images()
    
    # Print summary
    print("\n📊 Test Results Summary:")
    print(f"Uploads directory accessible: {'✅ Yes' if uploads_accessible else '❌ No'}")
    print(f"Profile photo upload and access: {'✅ Success' if photo_url else '❌ Failed'}")
    print(f"Resume upload and access: {'✅ Success' if resume_url else '❌ Failed'}")
    print(f"Project image upload and access: {'✅ Success' if project_image_url else '❌ Failed'}")
    print(f"Profile retrieval with files: {'✅ Success' if profile_files_accessible else '❌ Failed'}")
    print(f"Projects retrieval with images: {'✅ Success' if project_images_accessible else '❌ Failed'}")
    
    all_passed = uploads_accessible and photo_url and resume_url and project_image_url and profile_files_accessible and project_images_accessible
    print(f"\nOverall file upload and display test: {'✅ PASSED' if all_passed else '❌ FAILED'}")
    
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())