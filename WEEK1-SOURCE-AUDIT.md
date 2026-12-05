# Week 1 external source audit — 2026-12-06

This audit compares links in the saved Gemini/Tavily responses with the destination pages. A URL in an AI answer is evidence of a citation, not proof that the cited claim is correct or that a job is still open. Source pages and prices can change.

## Assignment 03 — career research

The saved responses contain 18 URL citations across five successful research scenarios (17 distinct URLs). All cited links were independently attempted. The following pages were accessible and relevant to at least the broad role or skill topic:

- [Indeed front-end fresher search](https://in.indeed.com/front-end-developer-fresher-jobs-in-India) contains fresher listings mentioning React and modern web technologies. It is a live search page, so its contents may change.
- [Glassdoor front-end fresher search](https://www.glassdoor.co.in/Job/frontend-developer-fresher-jobs-SRCH_KO0,26.htm) contains current-looking frontend listings and skill snippets. The count and vacancies are not stable evidence.
- [Placement India frontend search](https://www.placementindia.com/job-search/frontend-developer-fresher-jobs.htm) and [Node.js search](https://www.placementindia.com/job-search/node-js-developer-fresher-jobs.htm) are relevant listing pages; individual openings were not verified from these index pages.
- [SkillzenLoop Node.js internship on foundit](https://www.foundit.in/job/node-js-developer-intern-entry-level-fresher-backend-api-development-remote-skillzenloop-india-54495370) describes Node.js, APIs and databases, **but explicitly says applications are closed**.
- [JobLeads junior backend page](https://www.jobleads.com/in/job/junior-backend-developer-node-js--india--ed78a9858262f9f81929257244d20f0bf) describes Node.js, Express and JavaScript. The page mixes multiple employer descriptions; it supports broad skill relevance, not a verified active vacancy.
- [Foundit Delta4 backend posting](https://www.foundit.in/job/backend-developer-node-js-fresher-delta4-infotech-nagar-40497648) describes backend skills, **but explicitly says applications are closed**.
- [Glassdoor AI engineer fresher search](https://www.glassdoor.com/Job/fresher-ai-engineer-jobs-SRCH_IN115_KO0,19.htm) contains Python/data/ML snippets; it is a changing search page.
- [Experis fresher article](https://jobviareferral.com/%F0%9F%9A%80-experis-india-hiring-ai-engineer-freshers-2024-2025-2026-batch-chennai-bangalore/) describes an entry-level role, but says the announcement does **not** specify mandatory technical skills beyond qualification; its suggested Python/ML skills are the article author's guidance, not confirmed employer requirements.
- [onJob frontend article](https://onjob.io/blog/front-end-developer-jobs) is a general article about fresher roles, not a current employer posting.
- [Talentd INDmoney page](https://www.talentd.in/jobs/indmoney-is-hiring-frontend-developer-16lpa-fresher) was reachable, but is a third-party listing page and does not independently establish a current opening.

The cited Shine posting, three AI career/article pages (Him Job Portal, AI Experts Review and JobPulse), the Singapore Glints listing and one Indeed backend search URL were not accessible through the source inspection tool. Their specific claims and current status remain **unconfirmed**. The Singapore response has only that inaccessible Glints URL, so its location-specific market evidence is **not independently verified**. The saved Tavily tool trace confirms search execution, but does not preserve raw search-result bodies for exact citation-to-result matching.

## Assignment 06 — online ASUS comparison

The latest standalone comparison, after a prompt change to request exact model/price/URL pairs, cites two pages:

- [DealsMagnet offer page](https://www.dealsmagnet.com/deal/asus-vivobook-16-intel-core-i5-13420H-processor-16-1bPH77lG) for model X1605VA-MB1627WS at INR 47,960 could not be opened. The configuration, offer and current price are **unconfirmed**.
- [Tech Stories India article](https://techstoriesindia.in/2025/02/asus-vivobook-16-x1605va-mb9947ws/) is accessible. It describes **model X1605VA-MB9947WS** at an expected launch price of INR 74,990 and mentions a **different model X1605VA-MB947WS** at INR 79,990. The AI answer cited this page for the latter price, which appears in the article, but the article is from February 2025 and does **not establish a current retailer offer**.

The earlier standalone comparison cited four pages. [Croma's ASUS Vivobook listing](https://www.croma.com/l/portable-asus-vivobook-0afz00a.html) showed a 16 GB Vivobook 16 at INR 80,990 and an 8 GB model at INR 60,990 when inspected; it did not establish the AI's INR 49,990–69,990 entry range. [Times of India's named-model price table](https://timesofindia.indiatimes.com/technology/laptops-pc/asus-launches-new-vivobook-models-in-india-price-starts-at-rs-118990-all-details-here/articleshow/134285426.cms) lists INR 89,990–179,990 for different variants, not the response's INR 131,990 upper bound. The cited [Times Now](https://www.timesnownews.com/technology-science/asus-india-launches-zenbook-14-flip-oled-vivobook-s-14-flip-and-vivobook-15-specs-price-and-availability-article-93317022) and [CashKR](https://www.cashkr.com/articles/asus-zenbook-and-vivobook-price-in-india) pages could not be opened.

An even earlier comparison cited an accessible [Flipkart Vivobook 15 page](https://www.flipkart.com/asus-vivobook-15-intel-core-i7-13th-gen-16-gb-1-tb-ssd-windows-11-home-16-gb-graphics-x1502va-bq1298ws-laptop/p/itmbd7fa195072b0) showing a different configuration at INR 85,000 at inspection, and [NDTV Profit](https://www.ndtvprofit.com/technology/asus-vivobook-laptop-launched-in-india-price-features-and-availability-12058632) discussing other models from INR 89,990. Neither establishes a price for the fictional internal configuration.

The store's ASUS Vivobook has no model number or processor details. **No exact like-for-like current online price is independently verified.** The recorded answer's internal INR 55,000 price, RAM and stock come from the fictional assignment catalogue; its external comparison remains qualified evidence rather than a confirmed current market price.
