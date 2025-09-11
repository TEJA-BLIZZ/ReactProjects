# Image Reference Guide for React/Vite Projects

## Referencing Images in React/Vite Applications

### 1. Images in the `public` Folder

For images placed in the `public` folder, reference them using an absolute path (starting with `/`):

```jsx
// Correct way to reference images in the public folder
<img src="/images/ducati.jpg" alt="Ducati Motorcycle" />
<img src="/images/bmw.jpg" alt="BMW Motorcycle" />
<img src="/images/triumph.jpg" alt="Triumph Motorcycle" />
```

```css
/* Correct way to reference images in CSS files */
.slide {
  background-image: url('/images/b1.png');
}
```

**Important Notes:**
- Do NOT use relative paths like `./images/` or `../public/images/`
- The `public` folder is served as the root directory in Vite
- Files in the `public` folder are served as-is without any processing

### 2. Images in the `src` Folder

For images placed in the `src` folder, import them as modules:

```jsx
// Import images from src folder
import ducatiImage from './assets/ducati.jpg';
import bmwImage from './assets/bmw.jpg';
import triumphImage from './assets/triumph.jpg';

// Use imported images
<img src={ducatiImage} alt="Ducati Motorcycle" />
<img src={bmwImage} alt="BMW Motorcycle" />
<img src={triumphImage} alt="Triumph Motorcycle" />
```

### 3. Common Mistakes to Avoid

1. **Incorrect relative paths:**
   ```jsx
   // ❌ Wrong - Don't use relative paths for public folder images
   <img src="./images.png/ducati.jpg" alt="Ducati Motorcycle" />
   <img src="../public/images/ducati.jpg" alt="Ducati Motorcycle" />
   ```

2. **Missing leading slash:**
   ```jsx
   // ❌ Wrong - Missing leading slash for public folder images
   <img src="images/ducati.jpg" alt="Ducati Motorcycle" />
   ```

### 4. File Structure Example

```
project/
├── public/
│   ├── images/
│   │   ├── ducati.jpg
│   │   ├── bmw.jpg
│   │   └── triumph.jpg
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   └── App.jsx
└── index.html
```

### 5. When to Use Each Approach

**Use the `public` folder when:**
- You have static assets that don't need processing
- You need to reference images with static URLs
- You're migrating from another framework with existing image paths
- You have large images that shouldn't be bundled

**Use the `src` folder when:**
- You want images to be processed by Vite (optimized, hashed filenames, etc.)
- You're importing images dynamically
- You want to leverage module bundling features