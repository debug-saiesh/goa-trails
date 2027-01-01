# Goa Trails

[Open the travel guide](https://debug-saiesh.github.io/goa-trails/)

## Practical 8 · Final project

**Title**  
Goa Trails — A Responsive Multipage Travel Website

**Aim**  
To design and develop a website using HTML5, CSS3 and JavaScript that helps visitors explore Goa and plan a trip on a phone, tablet or computer.

**Theory**  
A multipage website uses separate HTML documents connected by hyperlinks. Each page uses the same navigation bar and stylesheet so that visitors can move between pages easily. HTML5 provides the structure of each page. CSS Grid arranges the destination cards, while Flexbox aligns the navigation and buttons. Media queries change the layout according to the screen width. For example, the four-column destination grid becomes two columns on a tablet and one on a phone.

JavaScript responds to user actions such as typing a place name, selecting a category or tapping a heart. The browser stores an ordered list of place IDs in localStorage so that visitors can return to their trip after refreshing the page. The download button converts the selected stops into a text file.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | index.html | Browse three featured scenes and filter popular places. |
| Destinations | destinations.html | Search ten places, open their guides and follow map links. |
| Itineraries | itineraries.html | Pick a one-, two- or three-day route and save the stops. |
| Travel Tips | tips.html | Open answers to common travel questions. |
| My Trip | trip.html | Reorder saved places, remove stops and download the plan. |

## Run the project

Open **index.html** in a modern browser. For consistent storage across pages, use VS Code Live Server or run `python -m http.server 8000` in this folder and open [localhost](http://localhost:8000/). The images, fonts and scripts are included. Maps and tourism links require internet access.

The five pages share **style.css** for the layout, **places.js** for destination and route data, and **app.js** for interactions. All file links are relative so the project also works in a GitHub Pages subdirectory.

## Try it

1. Open Destinations and search for **Panaji**.
2. Open Fontainhas and save it to My Trip.
3. Open Itineraries and save the two-day route. Fontainhas appears only once.
4. Reorder two stops in My Trip, refresh the page and download the plan.

## Credits and references

The scenery is AI-generated to illustrate real places. The suggested routes are examples and opening conditions can change. Fonts are DM Sans and Fraunces, distributed under the SIL Open Font License included in this folder.

- [Goa Tourism Development Corporation](https://goa-tourism.com/) covers [Agonda](https://goa-tourism.com/beach/agonda/), [Palolem](https://goa-tourism.com/beach/palolem/), [Divar Island](https://goa-tourism.com/popular-destination/divar-island/), [Aguada](https://goa-tourism.com/beach/aguada/) and [Fontainhas](https://goa-tourism.com/popular-destination/experience-fontainhas/).
- [Goa Forest Department](https://www.forest.goa.gov.in/index.php/wild-life-management) provides background on Dr Salim Ali Bird Sanctuary.
- [Government of Goa](https://www.goa.gov.in/places/dudhsagar-waterfalls/) describes Dudhsagar Falls.
- Incredible India covers [Vagator Beach](https://www.incredibleindia.gov.in/en/goa/goa/vagator-beach) and the [Basilica of Bom Jesus](https://www.incredibleindia.gov.in/en/goa/goa/basilica-of-bom-jesus).
- [The Goa Experience](https://www.goaexperience.co.uk/south-goa/cola-beach/) describes Cola Beach and its lagoon.
