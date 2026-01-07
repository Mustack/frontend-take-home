# Overview

I tried to focus on implementing the design, which seems to have a lot of details that differ from the default styles of Radix Themes. I tried to override the default theme using Radix Themes' mechanisms for defining overrides, using the Theme provider and global CSS variables as much as possible. The only thing I could not figure out how to override that way were border colors for buttons, so I created a custom component that wraps Radix Themes' Button and adds that style override.

I used the following in my solution:

1. NextJS: This is overkill for a solution like this, but it's familiar to me, and likely you, and provides a convenient way to build and serve the app.
1. React (Tanstack) Query: This handles caching for backend responses, with controls for invalidation, as well as auto-retry and auto.

### Tasks

- ✓ ~~1. Setup the "Users" and "Roles" tab structure~~
- ✓ ~~1. Add the users table~~
- ✓ ~~1. Add support for filtering the users table via the "Search" input field~~
- ✓ ~~1. Add support for deleting a user via the "more" icon button dropdown menu~~
- ✓ ~~1. Add support for viewing all roles in the "Roles" tab~~
- ✓ ~~1. Add support for renaming a role in the "Roles" tab~~
- ✓ ~~1. [Bonus] Add pagination to the user table~~

# How to run

- Run the following commands to install dependencies and start the API:
  ```bash
  cd client
  npm install
  npm run dev
  ```
- Visit http://localhost:3000 in your browser.

# What I changed from the design

- I made the "Delete user" text (and background on hover) red. This is a fairly standard UX for destructive actions that serves to convey the dangerous nature of the action, and adds some contrast with the "Edit user" option.

# Details I added beyond the design and assigned tasks

- A clear button in the search bar when it has text in it.
- Added a debounce to the search box.

# What I would do if I had more time

- Tests. (Unit and E2E)
- Improve the Loading UX for the tables when there is already data (when changing pages or searching). I would prefer to continue to show the old data while the new data is loading. I would dim the rows, and use the [inert attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert) on the rows. That would make it so that the rows are still there, visually, but it would prevent users from doing something that will be interupted, like opening an action menu, or navigating with a keyboard and/or using a screen reader to read old data.
- Fix the grays in my custom color palette. Some of the grays are not quite right, but I ran out of time trying to dial that in. I used the Radix Themes color palette generator, but I couldn't figure out what to set for the base gray value, so that they would line up with the grays in the design. I tried to get reasonably close, but I had to focus on more impactful parts for my submission.
- Override more CSS variables with values that make sense. There are some CSS variables that I overrode for specific parts of the design that I implemented, like "container3" but I did not set values for the other variables in that scale, like I would in a real app.
- Fix the race condition with the search. It's unlikely, but users could type something in the search box, and then click on a pagination button within 300ms. This could create a janky UX as the search applies after the page changes.
- Make the table keep its height regardless of how many rows of users/roles there are, so that it doesn't grow and shrink as the size of the data changes. We might want to avoid this in some situations, but if this table is the only content of the page, then I think it would be a nice touch.
- More robust validation for the "Edit role" form.
- Highlight text in rows when they are filtered by a search. This is helpful to show the user what they are looking for, but it also serves to make it more obvious that the data is filtered. I always like when tables like this give me some indication that results are filtered, because I sometimes forget that, and wonder why things are missing.
- Lint rule that ensures that developers do not import from Radix Themes directly in files outside of `src/theme`. This way, they won't accidentally get around any custom components that we might have wrapped from Radix Themes. We want them to always import from `@/theme` instead.

# Additional thoughts

- I might consider combining user table and roles table into some kind of generic table component. In a realistic application, if we expect to have more tables that will look and feel similar to these, we can try to create a generic component, to keep things consistent. That being said, without any more context, I'd be inclined to keep this separate and compose them with common parts, like the PaginationControls, so that they evolve in different ways, without creating a complex generic component.
