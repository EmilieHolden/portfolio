export type Project = {
  slug: string
  title: string
  undertitle: string
  summary: string
  image: string
  imageAlt: string
  caption: string
  tech: string[]
  description: string
  liveUrl?: string
  readmeUrl?: string
}

export const projects: Project[] = [
  {
    slug: "bidstack",
    title: "BidStack",
    undertitle: "Auction site",
    summary:
      "An auction site built with JavaScript and Tailwind CSS, with listings, bids and user profiles.",
    image: "/images/bidstack-screenshot1.png",
    imageAlt: "Screenshot of the feed from project BidStack",
    caption: "This is the auction feed that shows listings in BidStack.",
    tech: ["HTML", "Tailwind CSS", "JavaScript"],
    description:
      "BidStack is an online auction site where anyone can browse and search listings, and registered users get credits to bid on other people's items. I built it as my Semester Project 2 at Noroff, using the Noroff Auction API. Users can register, log in and log out, then browse, search and sort listings. Each listing shows its images, description and full bid history. Logged-in users can place bids, create, edit and delete their own listings, and update their profile with a new avatar, banner and bio. The layout is responsive, with a mobile menu on small screens. The site is built with vanilla JavaScript and Tailwind CSS, using Vite as the build tool. All data comes from the Noroff Auction API v2, including authentication, listings, bids and profiles.",
    liveUrl: "https://bid-stack.netlify.app/",
    readmeUrl: "https://github.com/EmilieHolden/bid-stack?tab=readme-ov-file",
  },
  {
    slug: "altora",
    title: "Altora",
    undertitle: "E-commerce application",
    summary:
      "An e-commerce app where you can search, sort and browse products, fill a cart and go through a simulated checkout. Built with React, TypeScript and Tailwind CSS.",
    image: "/images/altora-screenshot1.png",
    imageAlt: "Screenshot of the product listing page in project Altora",
    caption: "This is the product listing page in Altora.",
    tech: ["HTML", "Tailwind CSS", "TypeScript", "React"],
    description:
      "Altora is a responsive e-commerce app where you can browse products, add them to a cart and go through a simulated checkout. The products come from the Noroff Online Shop API. You can search for products and sort them by price or rating, and discounted products show both the old and new price. The cart lets you change quantities and updates the total as you go. The app also has a contact form with validation, loading and error states, breadcrumbs for navigation, and a layout that works on all screen sizes. Altora is built with React and TypeScript, using Vite and React Router for pages. The cart state is handled with Zustand, the styling with Tailwind CSS, and React Hot Toast shows small notifications, for example when a product is added to the cart. The site is deployed on Netlify.",
    liveUrl: "https://altorashop.netlify.app/",
    readmeUrl: "https://github.com/EmilieHolden/JSF_CA?tab=readme-ov-file",
  },
  {
    slug: "linkup",
    title: "Linkup",
    undertitle: "Layout for social media application",
    summary:
      "Linkup is the front end of a social media app, with login and registration, a feed with posts and a profile page. Responsive layout with HTML form validation.",
    image: "/images/linkup-screenshot.png",
    imageAlt: "Screenshot of the feed from project Linkup",
    caption: "This is the feed that displays the user's posts in Linkup.",
    tech: ["HTML", "Tailwind CSS", "JavaScript"],
    description:
      "A responsive front end for a social media platform, made for a CSS frameworks assignment. The focus was on building a clean, consistent design with a CSS framework rather than on functionality. The site has three pages. The login and register page uses HTML validation. The feed shows posts in a grid, with fields for searching, filtering and writing a new post. The profile page shows the user's info, posts, followers and who they follow. The content is static: there's no real login, and the search, filter and post form are design only. Built with Tailwind CSS and JavaScript, with images from Unsplash. The live demo is hosted on Netlify.",
    liveUrl: "https://linkup-emilie.netlify.app/",
    readmeUrl: "https://github.com/EmilieHolden/css-fw?tab=readme-ov-file",
  },
]
