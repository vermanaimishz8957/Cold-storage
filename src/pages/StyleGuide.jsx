import React from 'react';

// Example usage of all custom Tailwind classes
const StyleGuide = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          UP Cold Storage - Style Guide
        </h1>
        <p className="text-gray-600 mb-8">
          Component library and design system reference
        </p>

        {/* Colors */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="h-20 bg-primary rounded-lg mb-2"></div>
              <div className="text-sm font-mono">#10B981</div>
              <div className="text-xs text-gray-600">Primary (Emerald)</div>
            </div>
            <div>
              <div className="h-20 bg-accent rounded-lg mb-2"></div>
              <div className="text-sm font-mono">#F59E0B</div>
              <div className="text-xs text-gray-600">Accent (Amber)</div>
            </div>
            <div>
              <div className="h-20 bg-blue-500 rounded-lg mb-2"></div>
              <div className="text-sm font-mono">#3B82F6</div>
              <div className="text-xs text-gray-600">Info (Blue)</div>
            </div>
            <div>
              <div className="h-20 bg-red-500 rounded-lg mb-2"></div>
              <div className="text-sm font-mono">#EF4444</div>
              <div className="text-xs text-gray-600">Alert (Red)</div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Buttons</h2>
          <div className="space-y-3">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <button className="btn-accent">Accent Button</button>
          </div>
        </section>

        {/* Form Inputs */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Form Inputs</h2>
          <input
            type="text"
            placeholder="Text input"
            className="input-field"
          />
          <select className="input-field">
            <option>Select option</option>
            <option>Option 1</option>
            <option>Option 2</option>
          </select>
          <textarea
            placeholder="Textarea"
            className="input-field h-24 resize-none"
          />
        </section>

        {/* Cards */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Cards</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-bold text-gray-800 mb-2">Basic Card</h3>
              <p className="text-gray-600 text-sm">
                Standard card with shadow and padding
              </p>
            </div>
            <div className="card bg-primary-50 border-primary">
              <h3 className="font-bold text-primary mb-2">Highlighted Card</h3>
              <p className="text-gray-700 text-sm">
                Card with primary background
              </p>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Typography</h2>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Heading 1</h1>
            <h2 className="text-2xl font-bold">Heading 2</h2>
            <h3 className="text-xl font-bold">Heading 3</h3>
            <p className="text-mobile-base">Base text (16px)</p>
            <p className="text-mobile-lg">Large text (18px)</p>
            <p className="text-mobile-xl">Extra large (20px)</p>
            <p className="font-hindi">देवनागरी फ़ॉन्ट (Noto Sans Devanagari)</p>
          </div>
        </section>

        {/* Badges */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Badges</h2>
          <div className="flex flex-wrap gap-2">
            <span className="bg-primary-50 text-primary px-3 py-1 rounded-full text-xs font-medium">
              In Storage 📦
            </span>
            <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-medium">
              Pending ⏳
            </span>
            <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
              Completed ✓
            </span>
            <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
              Rejected ✗
            </span>
          </div>
        </section>

        {/* Loading Skeletons */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Loading States</h2>
          <div className="space-y-2">
            <div className="skeleton h-6 w-3/4"></div>
            <div className="skeleton h-4 w-full"></div>
            <div className="skeleton h-4 w-5/6"></div>
            <div className="skeleton h-10 w-full"></div>
          </div>
        </section>

        {/* Grid Layouts */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Grid Layouts</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-100 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold">150</div>
              <div className="text-xs text-gray-600">Bags</div>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold">51</div>
              <div className="text-xs text-gray-600">Days</div>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold">₹144k</div>
              <div className="text-xs text-gray-600">Rent</div>
            </div>
          </div>
        </section>

        {/* Progress Bars */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Progress Bars</h2>
          <div className="space-y-3">
            <div>
              <div className="text-sm mb-1">64% Occupancy</div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-primary h-4 rounded-full" style={{ width: '64%' }}></div>
              </div>
            </div>
            <div>
              <div className="text-sm mb-1">85% Full</div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-amber-500 h-4 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Icons with Labels */}
        <section className="card space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Icon Sizes</h2>
          <div className="flex gap-6 items-end">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2">
                <span className="text-white text-xl">📦</span>
              </div>
              <div className="text-xs">Large</div>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center mb-2">
                <span className="text-white">📦</span>
              </div>
              <div className="text-xs">Medium</div>
            </div>
            <div className="text-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                <span className="text-white text-sm">📦</span>
              </div>
              <div className="text-xs">Small</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StyleGuide;
