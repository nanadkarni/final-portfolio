# ReadMe
## HW Part 4 - Technical Interview Questions

1. My website is for potential hiring managers, as well as peers/young professionals who are also trying to break into the theme park industry.  One task a visitor could come to my site to do is to look at my portfolio projects, for example, they may want to look at my illusrations. Starting at my homepage, they can click on the 'art & more' tab in the navigation bar, they would see a collection of my artwork, from which they could then look at my individual project pages for more detail.

    The custom component I made is a wait time fetcher for my top 5 rollercoasters, which I put on my about page, as a fun quirky element that tells viewers a little bit more about me and what I care aboutl. A lot of people who will access my site will be rollercoaster enthusiasts, and looking at wait times/talking about favourite rollercoasters is a big part of the community, so it will be interesting to those people to compare the wait times at that moment. 

    The collection layout is defined in [MarkdownPostLayout.md](/src/layouts/MarkdownPostLayout.astro), and the content is in markdown files in [/art](/src/pages/art/). The component html is defined in [WaitTime.astro](src/components/WaitTime.astro), and its corresponding javascript is in [waitTimeFetcher.js](/src/waitTimeFetcher.js).

    At build time, the header, and footer are prerendered, and the the body of the page is rendered at that time.


## Build & Preview Instructions
Node Version Used: v24.16.0
Command to Install Dependencies: npm install
Command to build site: npm run build
Command to preview: npm run preview
Output Folder Name: /dist
