import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import { updateArtisanDetails } from '../../services/authService';

const ProfileCompletion = () => {
  const { currentUser, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userType: '',
    craftTypes: [],
    region: '',
    experience: '',
    bio: ''
  });
  
  const craftCategories = [
    'Pottery', 'Textiles', 'Woodworking', 'Jewelry',
    'Metalwork', 'Painting', 'Leatherwork', 'Embroidery'
  ];
  
  const experienceLevels = [
    'Less than 5 years', '5-10 years', '10-20 years', 'More than 20 years', 'Family tradition'
  ];
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleCraftSelection = (craft) => {
    // Toggle craft selection
    if (formData.craftTypes.includes(craft)) {
      setFormData({
        ...formData,
        craftTypes: formData.craftTypes.filter(item => item !== craft)
      });
    } else {
      setFormData({
        ...formData,
        craftTypes: [...formData.craftTypes, craft]
      });
    }
  };
  
  const handleUserTypeSelection = (type) => {
    setFormData({
      ...formData,
      userType: type
    });
    setStep(2);
  };
  
  const handleNextStep = () => {
    setStep(step + 1);
  };
  
  const handlePrevStep = () => {
    setStep(step - 1);
  };
  
  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Update artisan details in backend
      const updatedUserData = await updateArtisanDetails({
        ...formData,
        onboardingStatus: {
          profileCompleted: true,
          craftSelected: formData.craftTypes.length > 0,
          regionAdded: !!formData.region,
          bioAdded: !!formData.bio
        }
      });
      
      // Update user in context
      updateUser(updatedUserData);
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Profile update error:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-neutral-light py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Progress steps */}
        <div className="px-8 py-6 bg-white border-b">
          <div className="flex items-center justify-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
              2
            </div>
            <div className={`flex-1 h-1 mx-2 ${step >= 3 ? 'bg-primary' : 'bg-gray-200'}`}></div>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
              3
            </div>
          </div>
        </div>
        
        <div className="p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome to CraftConnect!</h2>
              <p className="text-gray-600 mb-8 text-center">Let's set up your account. Are you joining as:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div 
                  className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${formData.userType === 'artisan' ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-200 hover:border-gray-300'}`}
                  onClick={() => handleUserTypeSelection('artisan')}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary bg-opacity-10 text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-center mb-2">Artisan</h3>
                  <p className="text-gray-600 text-center">I create and sell handcrafted items</p>
                </div>
                
                <div 
                  className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${formData.userType === 'buyer' ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-200 hover:border-gray-300'}`}
                  onClick={() => handleUserTypeSelection('buyer')}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 flex items-center justify-center rounded-full bg-secondary bg-opacity-10 text-secondary">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-center mb-2">Buyer</h3>
                  <p className="text-gray-600 text-center">I'm interested in purchasing handcrafted items</p>
                </div>
              </div>
            </div>
          )}
          
          {step === 2 && formData.userType === 'artisan' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Tell Us About Your Craft</h2>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Select your craft categories (up to 3):
                </label>
                <div className="flex flex-wrap gap-3">
                  {craftCategories.map(craft => (
                    <div 
                      key={craft}
                      onClick={() => handleCraftSelection(craft)}
                      className={`px-4 py-2 rounded-full cursor-pointer transition-colors ${
                        formData.craftTypes.includes(craft) 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {craft}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="region" className="block text-gray-700 font-medium mb-2">
                  Region/Location:
                </label>
                <input
                  type="text"
                  id="region"
                  name="region"
                  value={formData.region}
                  onChange={handleInputChange}
                  placeholder="e.g., Rajasthan, Gujarat, Delhi"
                  className="form-input"
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="experience" className="block text-gray-700 font-medium mb-2">
                  Years of Experience:
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="">Select experience level</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex justify-between mt-8">
                <button 
                  onClick={handlePrevStep} 
                  className="btn-secondary"
                >
                  Back
                </button>
                <button 
                  onClick={handleNextStep} 
                  className="btn-primary"
                  disabled={formData.craftTypes.length === 0 || !formData.region || !formData.experience}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
          
          {step === 3 && formData.userType === 'artisan' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Profile</h2>
              
              <div className="mb-6">
                <label htmlFor="bio" className="block text-gray-700 font-medium mb-2">
                  Tell us about your craft and story:
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Share a bit about your craft, techniques, and what makes your work special..."
                  className="form-input"
                ></textarea>
              </div>
              
              <div className="flex justify-between mt-8">
                <button 
                  onClick={handlePrevStep} 
                  className="btn-secondary"
                >
                  Back
                </button>
                <button 
                  onClick={handleSubmit} 
                  className="btn-primary flex items-center"
                  disabled={loading || !formData.bio}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : 'Complete Profile'}
                </button>
              </div>
            </div>
          )}
          
          {/* Add buyer flow if needed */}
          {step === 2 && formData.userType === 'buyer' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Buyer Profile</h2>
              {/* Buyer-specific fields would go here */}
              <button 
                onClick={handleSubmit} 
                className="btn-primary w-full"
              >
                {loading ? 'Saving...' : 'Complete Profile'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCompletion;