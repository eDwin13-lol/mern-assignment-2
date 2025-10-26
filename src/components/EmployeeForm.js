import React, { useState } from 'react';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    location: '',
    salary: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.designation.trim()) {
      newErrors.designation = 'Designation is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.salary.trim()) {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary) || parseFloat(formData.salary) <= 0) {
      newErrors.salary = 'Salary must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          designation: '',
          location: '',
          salary: ''
        });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      designation: '',
      location: '',
      salary: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="alert alert-success text-center" role="alert">
            <h4 className="alert-heading">
              <i className="fas fa-check-circle me-2"></i>
              Success!
            </h4>
            <p className="mb-3">Employee information has been submitted successfully.</p>
            <hr />
            <div className="row">
              <div className="col-md-6">
                <strong>Name:</strong> {formData.name}
              </div>
              <div className="col-md-6">
                <strong>Designation:</strong> {formData.designation}
              </div>
              <div className="col-md-6">
                <strong>Location:</strong> {formData.location}
              </div>
              <div className="col-md-6">
                <strong>Salary:</strong> ${parseFloat(formData.salary).toLocaleString()}
              </div>
            </div>
            <p className="mb-0 mt-3">
              <small className="text-muted">Form will reset automatically in a few seconds...</small>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">
              <i className="fas fa-user-plus me-2"></i>
              Employee Registration Form
            </h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} noValidate>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="name" className="form-label">
                    <i className="fas fa-user me-1"></i>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="designation" className="form-label">
                    <i className="fas fa-briefcase me-1"></i>
                    Designation *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.designation ? 'is-invalid' : ''}`}
                    id="designation"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Enter job designation"
                  />
                  {errors.designation && <div className="invalid-feedback">{errors.designation}</div>}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="location" className="form-label">
                    <i className="fas fa-map-marker-alt me-1"></i>
                    Location *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.location ? 'is-invalid' : ''}`}
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter work location"
                  />
                  {errors.location && <div className="invalid-feedback">{errors.location}</div>}
                </div>

                <div className="col-md-6 mb-3">
                  <label htmlFor="salary" className="form-label">
                    <i className="fas fa-dollar-sign me-1"></i>
                    Salary *
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      className={`form-control ${errors.salary ? 'is-invalid' : ''}`}
                      id="salary"
                      name="salary"
                      value={formData.salary}
                      onChange={handleChange}
                      placeholder="Enter annual salary"
                      min="0"
                      step="1000"
                    />
                    {errors.salary && <div className="invalid-feedback">{errors.salary}</div>}
                  </div>
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn btn-primary me-3">
                  <i className="fas fa-save me-1"></i>
                  Submit Employee
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
                  <i className="fas fa-undo me-1"></i>
                  Reset Form
                </button>
              </div>
            </form>
          </div>
          <div className="card-footer text-muted">
            <small>
              <i className="fas fa-info-circle me-1"></i>
              All fields marked with (*) are required.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;