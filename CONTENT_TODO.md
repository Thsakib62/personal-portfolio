# Content verification and asset checklist

This portfolio separates supported facts from provisional wording. Review the supplied brief and paper bundle against official records before public launch. Do not add unpublished PDFs, copyrighted research files, a personal phone number, or sensitive security implementation detail.

## Publication verification

- [x] The IEEE-deposited Crossref record verifies IEEE Access publication in 2026, DOI `10.1109/ACCESS.2026.3756624`, the author order, and the IEEE Xplore document link. Owner confirmed PULSE under review at VTC 2027-Spring and a personal MECC 2025 poster presentation.
- [ ] Review the final IEEE Access publisher citation for volume, issue, final pages, and precise publication date before adding them. The publisher-deposited record currently gives the DOI and year but no final volume or page range.
- [x] Publisher-deposited DOI records confirm titles, authors, venues, and links for SATC 2026, MILCOM 2025, and ACMI 2021. The existing DOI links are retained.
- [ ] Reconcile the MECC 2025 Zenodo extended-abstract/poster record with a formal proceedings citation and page range before claiming indexed proceedings publication. The poster presentation is owner-confirmed.
- [ ] Confirm REDAP full CVPR 2027 submission before any public "submitted" or "under review" label. The registered manuscript and the PULSE manuscript remain private.
- [ ] Add page ranges, volume/issue where applicable, and publisher-exported BibTeX if the generated minimal citations need replacement.
- [ ] Review copyright and permissions before linking to or hosting papers, slides, posters, or manuscript PDFs.

## Research projects and media

- [ ] Obtain the LAPSE project source, protocol, contribution record, and verified findings. Its current brief entry establishes no platform, benchmark, metric, or publication claim.
- [ ] Review the SATC naturalistic-patch paper and project evidence before adding an individual role, apparatus details, or physical metrics. The current case study states coauthorship only.
- [ ] Resolve the IEEE Access fine-tuning-design and dataset-count differences between manuscript and archived artifacts before adding those details publicly. The physical pre/post comparison also changed base throttle and NMS confidence.
- [ ] Resolve whether the Chapter 4 collision descriptions have independently preserved physical evidence. Keep collision, QCar2 LiDAR spoofing, attack rates, and mitigation efficacy out of public claims until supported.
- [ ] Verify the source-panel mapping for REDAP restoration figures before publishing a before/after image. Keep submitted offline E1, later E3, and later E4 evidence separate.
- [ ] Verify individual contributions to each QCar1/QCar2 platform configuration before replacing collaborative system descriptions with sole-author claims.
- [ ] Verify datasets, models, metrics, implementation details, roles, and feature scope for the undergraduate projects before adding specifics.
- [ ] Confirm individual contributions, collaborators, dates, experimental protocols, limitations, and public outcomes for each graduate case study.
- [ ] Supply approved QCar1 and QCar2 photographs with captions and alt text; identify which setup appears in each image.
- [ ] Supply approved REDAP, PULSE, LAPSE, ROS 2, CARLA, and sensor-system diagrams or figures with meaningful alt text.
- [ ] Supply experiment demonstration videos with captions/transcripts and permission to publish.
- [ ] Review the approved case-study metrics with collaborators before public deployment; their run/frame/encounter units and evidence limits are recorded in the thesis evidence matrix and repository audits.
- [ ] Confirm that ROS 2/SROS2 details, research diagrams, and manuscripts are safe for public disclosure.

## Profile, education, experience, and achievements

- [x] Owner confirmed the M.S. in Electrical and Computer Engineering, 4.00/4.00 current GPA, successful thesis defense, pending December 2026 conferral, and MIST B.Sc. in CSE completed August 2021. Public copy preserves the pending conferral distinction.
- [x] Private academic records were checked for the displayed current graduate GPA and selected graduate and undergraduate coursework. The source records and course grades remain private; official M.S. degree conferral is still pending.
- [x] Owner confirmed the May 2024–Present Graduate Research Assistant appointment and the December 2019–January 2020 Robi Hardware Engineer Intern role and duties.
- [x] Owner confirmed NSF REU graduate mentoring in summers 2025 and 2026, the Banglalink placement and board scholarships, and selected 2020 leadership roles.
- [x] Professional portrait supplied and approved for the homepage; the public copy contains no source metadata.
- [ ] Check official degree-conferral notice when issued. Owner-confirmed credentials remain distinct from independently inspected official records.
- [ ] Verify individual roles and exact technologies for earlier collaborative projects before adding personal-ownership claims. The IoT project is independently confirmed as post-undergraduate; its exact date and performance metrics remain open.
- [ ] Remediate the credential exposure in the ANGTHAS source repository through a separate private security process before promoting its link.

## Links and documents

- [x] Owner supplied and authorized institutional and personal professional email addresses, plus GitHub, LinkedIn, Google Scholar, ORCID, and Kaggle links. The Contact page presents both email addresses by purpose; the shared footer retains the institutional address.
- [x] Owner approved the exact finalized two-page engineering resume PDF for public distribution. The source and public copy must retain SHA-256 `A628773404CB6FF77D1BDBE7BC082A1F50E5A51838FABED71E64C71B22515457`. The six earlier public CV/resume PDFs are removed from new builds; private archives remain untouched.
- [ ] Verify the new `/documents/Tahmid_Hasan_Sakib_Resume.pdf` URL, MIME type, download behavior, checksum, native preview, and keyboard/accessibility behavior on a newly authorized Cloudflare preview. Existing historical deployments may still serve the earlier six PDF paths.
- [x] The finalized PDF includes owner-approved contact information. The Contact page now lists the separately authorized personal email; the phone number remains confined to the unchanged PDF.
- [ ] Reconcile the resume's REDAP "under review" line with completed full-submission confirmation. The website retains "registered; full submission pending" until verified. IEEE Access's DOI and document link are verified; final volume/issue/pages and exact publication date still require publisher citation review.
- [ ] Perform a human screen-reader check of PDF reading order and links if required for final accessibility signoff. Tagged PDFs and selectable text do not establish PDF/UA compliance.
- [ ] Verify any future lab/institution profile or personal domain link before adding it.
- [ ] Provide approved repository and demo links. There are no guessed URLs in the site.
- [ ] Set final canonical URL and social preview assets after a domain is selected.

## Final review

- [x] Phase 7E local audit checked tracked assets, build output, dependency advisories, contact targets, route and history behavior, automated accessibility, and 360–1440 px layouts. See `PREDEPLOYMENT_AUDIT.md` for findings and scope limits.
- [ ] Review mobile layouts, keyboard interaction, contrast, and both themes on real devices and with assistive technology. Local automated checks are complete.
- [x] Phase 7G.2 prepared a Cloudflare Pages launch checklist. The site now relies on Pages' documented SPA fallback; an unsupported catch-all `200` `_redirects` rule was removed. A nested document 404 page was added for missing PDF requests. Static summary-card metadata was added without inventing a production URL. No Cloudflare deployment occurred.
- [x] Phase 7G.3 prepared an opt-in live preview smoke suite and controlled project-creation instructions. The command requires an explicit preview URL and project name; it is excluded from the normal local test suite. No Cloudflare project or deployment was created.
- [ ] Obtain separate owner authorization for any Pages project, temporary holding-page deployment, publicly accessible preview upload, GitHub connection, or Access configuration. A Git-integrated project with `main` as production may publish the site immediately.
- [ ] Choose the actual production `*.pages.dev` URL or later custom domain. Decide canonical URL, sitemap, indexing policy, and social-preview image after the URL and asset rights are confirmed. Production indexing is proposed; preview `noindex` must be checked on Cloudflare.
- [ ] Verify Pages build logs and resolved Node version, direct SPA routes/refresh, unknown routes, the new single resume PDF MIME type/download/hash, removed old PDF paths, and missing-document HTTP 404 on an authorized updated Cloudflare preview. Local Vite preview is not a Cloudflare routing test.
- [ ] Complete real-device and screen-reader review of the site and public PDFs; confirm light/dark themes and 360–1440 px layouts on the deployed preview.
- [ ] Review public research copy, metrics, figures, attribution, and security-disclosure limits with the owner and relevant collaborators before public launch.
- [ ] Review all public copy and status labels, then authorize deployment separately. This audit phase does not deploy the site.
