sciencetechunep.org: preview website (static HTML)
===================================================

What this is
A complete, linked set of static pages for the STC Major Group website.
No database or WordPress needed. Open index.html in a browser to preview.

Pages
index.html                 Home
about.html                 About us
our-work.html              Our work and 13th ASCPR outcomes
statements.html            Statements archive with filters and PDF downloads
topics.html                Priority topics and working groups
members.html               Members (link to UNEP's list of 118) and core group
support.html               Funding needs: Science-Policy Forum and regular work
gallery.html               Photo gallery with a click-to-enlarge viewer
news.html                  News and events
news-13th-ascpr.html       Article: 13th ASCPR
news-chief-scientist.html  Article: meeting the Chief Scientist
news-group-of-friends.html Article: spotlight at the Group of Friends of Science
get-involved.html          Join, volunteer, partner (with form)
contact.html               Contact form
privacy.html               Draft privacy policy
404.html                   Page not found

How to host it
1. Bluehost: open File Manager (or use FTP) and upload everything in this
   folder into public_html. Keep the folder structure as it is.
2. Free alternatives for a preview: Netlify Drop (drag the folder onto
   app.netlify.com/drop) or GitHub Pages.
3. On Bluehost, set 404.html as the custom error page if you want it used.

Before sharing the link publicly
- Get consent from everyone shown in the photos.
- Photos ed-meeting.jpg, mgfc-ed-meeting.jpg and ram-gerry-unep.jpg come from
  UNEP's photo stream. Check the licence and add the required credit.
- Confirm that everyone in the core group list agrees to be named.
- Confirm with UNEP's Civil Society Unit that "unep" in the domain is acceptable.
- Have members review all copy and get co-facilitator approval.
- The forms do not send anything yet. Connect them to a form service
  (for example Formspree) or rebuild them in WordPress with Fluent Forms.
- info@sciencetechunep.org is a placeholder until the domain and mailbox exist.
- The footer of each page invites corrections to ram@naturalist.school.

Adding photos to the gallery
Copy the photo into assets/img, then copy one <figure> block in gallery.html
and change the file name and caption.

Editing
Text lives directly in each .html file. Colours and fonts are set at the top
of assets/css/style.css. PDFs are in assets/docs, photos in assets/img.
