# ReadMe

## Build & Preview Instructions
Node Version Used: v24.16.0
Command to Install Dependencies: npm install
Command to build site: npm run build
Command to preview: npm run preview
Output Folder Name: /dist

## Rebuild Checks
The shared components are the [header](/src/components/Header.astro), including the navigation bar, and the [footer](/src/components/Footer.astro). All the pages contain it, for checking, two examples are my [homepage](/src/pages/index.astro), and my [about page](/src/pages/about.astro).

My collection is on the [illustrations page](/src/pages/illustration.astro), with new markdown files being added to [/art](/src/pages/art/) updating that page.



## HW Part 4 - Technical Interview Questions

1. My website is for potential hiring managers, as well as peers/young professionals who are also trying to break into the theme park industry.  One task a visitor could come to my site to do is to look at my portfolio projects, for example, they may want to look at my illusrations. Starting at my homepage, they can click on the 'art & more' tab in the navigation bar, they would see a collection of my artwork, from which they could then look at my individual project pages for more detail.

    The custom component I made is a wait time fetcher for my top 5 rollercoasters, which I put on my about page, as a fun quirky element that tells viewers a little bit more about me and what I care aboutl. A lot of people who will access my site will be rollercoaster enthusiasts, and looking at wait times/talking about favourite rollercoasters is a big part of the community, so it will be interesting to those people to compare the wait times at that moment. 

    The collection layout is defined in [MarkdownPostLayout.md](/src/layouts/MarkdownPostLayout.astro), and the content is in markdown files in [/art](/src/pages/art/). The component html is defined in [WaitTime.astro](src/components/WaitTime.astro), and its corresponding javascript is in [waitTimeFetcher.js](/src/waitTimeFetcher.js).

    At build time, the header, and footer are prerendered, and the the body of the page is rendered at that time.

4. (A)
    If the theme park wait times API was frequently unavailable, (and this add on might just generally be useful) and I had more time, I would include a local time display to each ride, as they are in different time zones/parks have different opening hours. Since wait times update rather frequently, and also the api responds to when the park is closed rather fast, it is not a huge concern to have 'out of date' information. I could include a fallback with a link to a live wait time tracking website, as well as the website of the parks themsevles, though usually to ge tthe information from the original source, you need to download an app. 

5. AI Code Review (Gave my waitTimeFetcher.js function)

<img src="./AI 1.png" width = 600px/>
<img src="./AI 2.png" width = 600px/>
<img src="./AI 3.png" width = 600px/>

The AI pointed out that all 'caught' errors currently display the same generic message, which is true, and could lead to issues with maintainability for future developers not knowing the exact roots of issues. This is fair enough, as my current catch statement is the following: 

    catch (error) {
            this._error= "unfortch, we could not find the ride wait time right now! consider going to the park to find out ;D"
            this._data = null;
            console.error("Could not load the message.", error);
        }  
It also says "I would recommend keeping the actual error information separate from the user-facing message.",  as I save the error message in a variable, and print that to the console, but it's fix for the catch statement doesn't actually change this. Also, I do keep them separarate error message is only printed to the console for devlopers, users get a custom message.
