// config/pages/assessment.js —
export const page = {
    "slug": "assessment",
    "name": "Assessment",
    "view": "rows",
    "seo": {
      "title": "Assessment Questionaire - DJJ",
      "description": "The people and the principles behind DJJ."
    },
    "rows": [
      {
        "flush": true,
        "modules": [
          {
            "module": "assessment",
			  "props": {
  				"capture": {
  					"enabled": true,
  					"endpoint": "https://formspree.io/f/mljbkqyr",
  					},
			  }
          }
        ]
      },
      {
        "flush": true,
        "modules": [
          {
            "module": "cta",
            "props": {
              "title": "Ready to see what DJJ can do?",
              "text": "Book a free 20-minute call. No pressure, just a straight answer about whether we fit.",
              "cta": {
                "label": "Get started",
                "to": "/contact"
              }
            }
          }
        ]
      }
    ]
  }
