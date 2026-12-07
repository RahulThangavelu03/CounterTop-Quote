# Counter Quote – Assignment Answers

## Contact Information

- **Name:** Rahul Thangavelu
- **Email:** rahulthangavelu@gmail.com
- **Phone:** 9095032123

## Research and Approach

I looked into the main factors that affect countertop pricing: material, surface area, edge profile, corners and sink cutouts. I used these factors to build a simple, configurable pricing model.

The prices in this application are illustrative estimates used to demonstrate the calculation. They are not intended to represent actual supplier quotes.

## Pricing Decisions

The application calculates the price using these assumed rates:

- **Material (per sq. ft.):** Granite – $45, Quartz – $65, Marble – $75.
- **Edge profile (per linear ft.):** Eased – $0, Bullnose – $12, Ogee – $20.
- **Corners:** Standard – $0, Rounded – $8, Beveled – $12 per corner.
- **Sink:** None – $0, Single – $150, Double – $250.

The total is calculated from the countertop area, perimeter, corner count and selected sink option. The backend recalculates the price when a job is created or updated.

## Use of AI

I used ChatGPT as a development assistant to help understand implementation issues, review code, troubleshoot errors and improve parts of the application. I reviewed the generated suggestions, made changes and tested the application myself.

## What I Would Ask an Industry Expert

I would ask how countertop shops calculate material waste, cutouts, installation, seams and labour costs, and how pricing differs between materials and suppliers.

## Omitted Features and Future Improvements

I focused on the core shapes, dimensions, configuration options, pricing and saved jobs. More advanced drawing features such as freehand drawing, angled sections and custom bump-outs were left out to keep the scope manageable.

Given more time, I would improve the drawing editor, add more complex countertop shapes and incorporate more detailed real-world pricing rules.

## How to Run the Application

1. Install Docker Desktop.
2. Extract the project.
3. Open a terminal in the project root.
4. Run:

   ```bash
   docker compose up --build
   ```

5. Open the frontend at `http://localhost:5173`.
6. Open the API Swagger page at `http://localhost:5080/swagger`.

To stop the application, run:

```bash
docker compose down
```

## Testing

- Backend automated tests: 5 passed.
- Frontend production build: successful.
- API endpoints were tested using Swagger.
