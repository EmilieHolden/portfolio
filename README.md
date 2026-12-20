# Portfolio

![Screenshot of the portfolio home page](public/images/screenshot-portfolio.png)

My personal portfolio as a frontend developer. It introduces who I am, lists my tech skills and shows a selection of projects I've built at Noroff.

## Description

The portfolio is a small single-page application built with React, TypeScript and Tailwind CSS. The home page has a short introduction, an "About me" section with my tech skills, and a grid of project cards. Each card links to its own project page with a screenshot, a description, the tech stack used, and links to the live site and the project's GitHub README.

- **Home page** with introduction, about me, tech skills and project cards
- **Project pages** at `/projects/:slug`, generated from the project data in [src/data/projects.ts](src/data/projects.ts)
- **Share button** on each project page that uses the Web Share API, and falls back to copying the link to the clipboard
- **404 page** for unknown routes and project slugs
- **Responsive layout** that works on mobile, tablet and desktop
- **Accessibility** in mind: semantic HTML, alt text, screen reader labels for links that open in a new tab, and animations only when the user hasn't asked for reduced motion

Featured projects:

- [BidStack](https://bid-stack.netlify.app/) – auction site
- [Altora](https://altorashop.netlify.app/) – e-commerce application
- [Linkup](https://linkup-emilie.netlify.app/) – layout for a social media application

## Built With

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Lucide Icons

## Getting Started

### Installing

1. Clone the repo:

```bash
git clone https://github.com/EmilieHolden/portfolio.git
```

2. Move into the project folder:

```bash
cd portfolio
```

3. Install the dependencies:

```bash
npm install
```

### Running

To run the app locally, run:

```bash
npm run dev
```

Then open the URL Vite prints in the terminal

Other useful commands:

```bash
npm run build    # type-check and build for production into dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Contributing

This is a personal portfolio, so I'm not looking for contributions to the content. If you find a bug or have a suggestion, feel free to open an issue. If you want to suggest a code change, please open a pull request so it can be reviewed before it's merged.

## Contact

[My GitHub page](https://github.com/EmilieHolden)

[My LinkedIn page](https://www.linkedin.com/in/emilie-holden-4b0916312/)

## Acknowledgments

- Made as part of my frontend development studies at Noroff
