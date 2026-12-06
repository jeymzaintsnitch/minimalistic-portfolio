# James Catalan's Portfolio

A minimal personal portfolio showcasing my background, work experience, hobbies, and projects. The James page also shares what I'm currently doing and a few photos. Built with React and Vite, with light and dark themes.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run lint` and `npm run build` to check the site before deployment.

## Edit the wishlist

Edit `WishlistBody` in `src/data/wishlist.jsx` using tags such as `<h2>`, `<p>`, and `<li>`. Use `marginBlockEnd` for vertical spacing and `paddingInlineStart` for indentation.

Save photos in `public/assets/wishlist`. Use the exact path relative to that folder, including any subfolders and the extension.

```jsx
<li style={{ marginBlockEnd: '1rem' }}>
  Mechanical keyboard
  <WishlistPhoto file="tech/keyboard.jpg" alt="Black mechanical keyboard" />
</li>
```
