# Cloud Route · مسار السحابة

Short, interactive lessons for the **AWS Certified Cloud Practitioner** pathway, in English and Arabic.

The site follows the seven modules of the AWS Cloud Practitioner pathway offered by MCIT on FutureX: 31 lessons of about four minutes each. Every lesson has one idea, a real-world example, something to try, a business view and a technical view, key terms, and a quick check. A route map tracks progress, and an optional "Exam extras" section has exam facts, a weighted mock exam and a service guide.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Files

| File | What it holds |
|---|---|
| `index.html` | Page shell: header, main area, footer |
| `styles.css` | Design tokens (light and dark), layout, components |
| `content.js` | All lessons, questions, services and interface text, each as `[English, Arabic]` |
| `app.js` | Routing, the route map, lesson player, interactive figures, quizzes |

To edit a lesson, change its entry in `LESSONS` in `content.js`. Each question lists the correct option first; options are shuffled when shown.

## Notes

Facts were checked against AWS and Saudi government pages on 4 December 2026. AWS changes often, so confirm anything you rely on.

Independent study project by Abdulaziz Alsumairi. Not affiliated with or endorsed by Amazon Web Services. AWS and the service names are trademarks of Amazon.com, Inc. or its affiliates.
