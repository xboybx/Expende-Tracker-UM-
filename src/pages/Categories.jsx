import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag } from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';

const Categories = ({ categories = [], onAddCategory, onUpdateCategory, onDeleteCategory }) => {
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    icon: '📂'
  });
  const [errors, setErrors] = useState({});

  const colorOptions = [
    { value: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', label: 'Red', color: 'bg-red-500' },
    { value: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', label: 'Blue', color: 'bg-blue-500' },
    { value: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300', label: 'Green', color: 'bg-green-500' },
    { value: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', label: 'Yellow', color: 'bg-yellow-500' },
    { value: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300', label: 'Purple', color: 'bg-purple-500' },
    { value: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300', label: 'Pink', color: 'bg-pink-500' },
    { value: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300', label: 'Indigo', color: 'bg-indigo-500' },
    { value: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300', label: 'Teal', color: 'bg-teal-500' },
  ];

  const iconOptions = ['📂', '🍕', '🚗', '🎬', '💡', '🛍️', '🏥', '✈️', '💰', '💻', '🎯', '🎮', '📚', '⚽', '🎵'];

  const handleAddCategory = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      icon: '📂'
    });
    setShowCategoryForm(true);
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      color: category.color,
      icon: category.icon
    });
    setShowCategoryForm(true);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const categoryData = {
      name: formData.name.trim(),
      color: formData.color,
      icon: formData.icon
    };

    try {
      if (editingCategory) {
        await onUpdateCategory(editingCategory.id, categoryData);
      } else {
        await onAddCategory(categoryData);
      }
      setShowCategoryForm(false);
      setEditingCategory(null);
      setFormData({
        name: '',
        color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        icon: '📂'
      });
      setErrors({});
    } catch (error) {
      console.error('Error submitting category:', error);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Categories</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Organize your transactions with custom categories
          </p>
        </div>
        <Button onClick={handleAddCategory} className="shadow-button">
          <Plus size={16} className="mr-2" />
          Add Category
        </Button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-card border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-150"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {category.name}
                  </h3>
                </div>
              </div>
              <div className="flex space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditCategory(category)}
                  className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                >
                  <Edit2 size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteCategory(category.id)}
                  className="text-gray-600 hover:text-error-600 dark:text-gray-400 dark:hover:text-error-400"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${category.color}`}>
                <Tag size={14} className="mr-1" />
                {category.name}
              </span>
            </div>
          </div>
        ))}

        {categories.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">📂</div>
            <p className="text-gray-500 dark:text-gray-400 text-lg">No categories yet</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
              Create your first category to start organizing transactions
            </p>
            <Button
              onClick={handleAddCategory}
              variant="outline"
              className="mt-4"
            >
              <Plus size={16} className="mr-2" />
              Add Category
            </Button>
          </div>
        )}
      </div>

      {/* Category Form Modal */}
      <Modal
        isOpen={showCategoryForm}
        onClose={() => {
          setShowCategoryForm(false);
          setEditingCategory(null);
          setErrors({});
        }}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Enter category name"
            error={errors.name}
            required
          />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Color
            </label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange('color', option.value)}
                  className={`
                    flex items-center justify-center p-3 rounded-lg border-2 transition-colors
                    ${formData.color === option.value 
                      ? 'border-primary-500' 
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }
                  `}
                >
                  <div className={`w-6 h-6 rounded-full ${option.color}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Icon
            </label>
            <div className="grid grid-cols-5 gap-2">
              {iconOptions.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => handleChange('icon', icon)}
                  className={`
                    flex items-center justify-center p-3 rounded-lg border-2 transition-colors text-xl
                    ${formData.icon === icon 
                      ? 'border-primary-500' 
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }
                  `}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Preview
            </label>
            <div className="flex justify-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${formData.color}`}>
                <span className="mr-1">{formData.icon}</span>
                {formData.name || 'Category Name'}
              </span>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setShowCategoryForm(false);
                setEditingCategory(null);
                setErrors({});
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
            >
              {editingCategory ? 'Update' : 'Add'} Category
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Categories;