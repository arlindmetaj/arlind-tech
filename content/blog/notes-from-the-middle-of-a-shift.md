---
title: Notes From the Middle of a Shift
date: 2026-12-12
description: Which engineering skills still matter as AI writes more of the code, how they connect, and the new roles built around them.
tags: [ai, engineering, careers]
---

> *Status: Living document — adding more observations as the industry evolves.*

---

## 1. The Core Question

Most engineers are asking the same question right now: *Will the skills we spent years building still matter in the coming years?*

To some degree, yes. The real question is **which ones?**

This year has been a proof point for where the industry is heading and how we need to revamp our skills. Most software factories spent months trying to prove that agentic AI is the new way of working, the so-called "dark factory" where agents write and ship the code. Along the way we discovered that implementing code is not the hard part anymore. Understanding the domain and the client's needs, and making the right calls on the product, is what shapes a good engineer in this agentic era.

Agents aren't going to prompt themselves, at least not yet. Last-mile debugging, overall architecture, requirements specification, and working directly with business units or clients are all still human responsibilities. People will also keep building frontends, just much faster. There's a good chance we'll do more or less the same kind of work, only done differently.

## 2. Writing Code Is Cheap. Judgment Isn't.

There's a growing realization across the industry that writing code is cheap, even if some people still refuse to believe it.

What keeps you in the loop isn't typing speed or memorizing syntax. It's knowing *what* to build and *how it fits* into everything around it.

## 3. What Keeps You in the Loop

As touched on above, the two most important skills are **system thinking** and **product thinking**.

### System thinking

> An approach to understanding complex problems by looking at the whole system and how its parts interact, rather than breaking everything down into isolated pieces.

### Product thinking

> A problem-first mindset that connects user needs with business goals to build meaningful products.

### Domain, markets and communication

From another perspective, being able to communicate clearly and understand the domain and market you operate in can make a real difference for you inside a company.

The domain tells you how the business actually works. The market tells you who the users are, what competitors do, and where things are going. Communication is what lets you turn all of that into shared understanding with product, business and other engineers.

### How they connect

None of these work on their own. They feed into each other:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 910 500" role="img" aria-labelledby="eitl-title eitl-desc" style="width:100%;height:auto;max-width:910px;display:block;margin:0 auto;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif">
  <title id="eitl-title">How domain, markets, product, system and communication connect</title>
  <desc id="eitl-desc">Domain knowledge and market understanding feed product decisions. Product sets requirements for the system, and the system pushes back with constraints and cost. What ships feeds back into understanding the domain and market. Communication runs underneath every step.</desc>
  <defs>
    <marker id="eitl-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style="fill:var(--accent,#c2410c)"/>
    </marker>
    <marker id="eitl-arrow-dim" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" style="fill:var(--dim,#79716b)"/>
    </marker>
  </defs>
  <style>
    .eitl-node{fill:var(--bg,#fafaf9);stroke:var(--line,#d6d3d1);stroke-width:1.5}
    .eitl-band{fill:var(--hi,#f5f4f2);stroke:var(--line,#d6d3d1);stroke-width:1.5}
    .eitl-flow{fill:none;stroke:var(--accent,#c2410c);stroke-width:1.75}
    .eitl-back{fill:none;stroke:var(--dim,#79716b);stroke-width:1.5;stroke-dasharray:5 5}
    .eitl-tie{stroke:var(--line,#d6d3d1);stroke-width:1.5;stroke-dasharray:2 5}
    .eitl-label{fill:var(--ink,#1c1917);font-weight:600;font-size:15px;letter-spacing:.05em}
    .eitl-sub{fill:var(--dim,#79716b);font-size:12.5px}
    .eitl-edge{fill:var(--dim,#79716b);font-size:12px;font-style:italic}
    .eitl-dot{fill:var(--accent,#c2410c)}
  </style>
  <path class="eitl-back" d="M790,150 C790,20 130,20 130,58" marker-end="url(#eitl-arrow-dim)"/>
  <text class="eitl-edge" x="460" y="28" text-anchor="middle">what you ship teaches you more</text>
  <rect class="eitl-node" x="30" y="62" width="200" height="82" rx="14"/>
  <circle class="eitl-dot" cx="52" cy="92" r="4"/>
  <text class="eitl-label" x="64" y="97">DOMAIN</text>
  <text class="eitl-sub" x="52" y="122">How the business works</text>
  <rect class="eitl-node" x="30" y="236" width="200" height="82" rx="14"/>
  <circle class="eitl-dot" cx="52" cy="266" r="4"/>
  <text class="eitl-label" x="64" y="271">MARKETS</text>
  <text class="eitl-sub" x="52" y="296">Users, competitors, trends</text>
  <rect class="eitl-node" x="400" y="150" width="180" height="82" rx="14"/>
  <circle class="eitl-dot" cx="422" cy="180" r="4"/>
  <text class="eitl-label" x="434" y="185">PRODUCT</text>
  <text class="eitl-sub" x="422" y="210">What to build, and why</text>
  <rect class="eitl-node" x="700" y="150" width="180" height="82" rx="14"/>
  <circle class="eitl-dot" cx="722" cy="180" r="4"/>
  <text class="eitl-label" x="734" y="185">SYSTEM</text>
  <text class="eitl-sub" x="722" y="210">How it gets built</text>
  <path class="eitl-flow" d="M230,103 C320,103 320,178 396,178" marker-end="url(#eitl-arrow)"/>
  <text class="eitl-edge" x="318" y="92" text-anchor="middle">which problems are real</text>
  <path class="eitl-flow" d="M230,277 C320,277 320,204 396,204" marker-end="url(#eitl-arrow)"/>
  <text class="eitl-edge" x="318" y="304" text-anchor="middle">what's worth building</text>
  <path class="eitl-flow" d="M580,177 L696,177" marker-end="url(#eitl-arrow)"/>
  <text class="eitl-edge" x="640" y="166" text-anchor="middle">requirements</text>
  <path class="eitl-back" d="M700,205 L584,205" marker-end="url(#eitl-arrow-dim)"/>
  <text class="eitl-edge" x="640" y="226" text-anchor="middle">constraints, cost</text>
  <line class="eitl-tie" x1="130" y1="318" x2="130" y2="392"/>
  <line class="eitl-tie" x1="490" y1="232" x2="490" y2="392"/>
  <line class="eitl-tie" x1="790" y1="232" x2="790" y2="392"/>
  <rect class="eitl-band" x="30" y="392" width="850" height="78" rx="14"/>
  <circle class="eitl-dot" cx="52" cy="422" r="4"/>
  <text class="eitl-label" x="64" y="427">COMMUNICATION</text>
  <text class="eitl-sub" x="52" y="452">Runs under every step: shared understanding with users, product, business and other engineers</text>
</svg>

- **Domain and markets feed product.** Knowing the business shows which problems are real; knowing the market shows which ones are worth solving.
- **Product sets the requirements for the system.** What you decide to build defines what the system has to do.
- **The system pushes back.** Constraints and cost shape what is actually feasible.
- **What you ship closes the loop.** Every release teaches you something new about the domain and the market.
- **Communication runs underneath all of it.** Without it, each step happens in isolation.

## 4. Before AI: How These Skills Were Built

Let's dive deeper into how these two skills were applied and shaped before AI.

### System thinking

System thinking isn't a new idea. It has been studied in engineering for about 25 years. One of the most cited studies is Heidi Davidz's MIT PhD research, published in [*Systems Engineering* in 2008](https://doi.org/10.1002/sys.20081). She ran 205 interviews across 10 companies, mostly in US aerospace, and compared two control groups with senior systems engineers and proven strong systems thinkers. Her finding: systems thinking develops mainly through experiential learning, combined with certain individual characteristics: tolerance for ambiguity, curiosity, openness, strong interpersonal and communication skills, the ability to ask the right questions, the ability to navigate complexity, and analytical ability.

### Product thinking

Product thinking is a relatively new term. Before, we used to talk about it more as domain ownership or domain knowledge. As a skill, it has barely been studied under its new name, and most of what's written about the "product-minded engineer" comes from practitioners, not research. The closest evidence is Microsoft's study [*What Makes a Great Software Engineer?*](https://faculty.washington.edu/ajko/papers/Li2015GreatEngineers.pdf) (Li, Ko and Zhu, 2015), based on interviews with 59 experienced Microsoft engineers and a follow-up survey of almost 2,000 more. Several of the traits that set great engineers apart are what we'd now call product thinking:

- **Seeing the forest and the trees:** looking at a problem at every level, from technical details to customer needs, company vision and industry trends.
- **Knowing the customer and the business:** understanding the role the product plays in people's lives and why the company is building it at all.
- **Knowing the domain:** being familiar with the product's space and its competitors.
- **Making informed decisions:** weighing options, likely outcomes and trade-offs such as quality versus time to market, based on real context rather than book knowledge.
- **Knowing the people:** who owns what, who the stakeholders are, and how to align with them.

Where this skill comes from matters too. A study of seven software companies ([Fuller and Kruchten, 2021](https://arxiv.org/abs/2006.04238)) found that whether a team develops a deep understanding of its domain depends heavily on how the organisation is set up. **Teams split into narrow specialisms, kept away from customers, rarely get there.**

### Can someone have one without the other?

I think you can have one without the other, because they grow from different exposure. System thinking comes from living with technical consequences: building, running and fixing real systems over time. Product thinking comes from being close to users and business decisions. An engineer can spend years on complex systems inside a team that never talks to a customer, or the opposite.

But the best engineers combine the two. Microsoft's "forest and trees" trait covers both at once: the technical details at one end, the customer and the business at the other. Design research has argued the same for years, treating systems thinking and design thinking as complementary rather than separate.

The simplest way I can put it: **product thinking is system thinking where the parts include people.** Users, the business and the market are part of the system too. That's the loop in the diagram above.

## 5. The Shift in Engineering Roles

I came across an interesting [post on X](https://x.com/mihail_eric/status/2130726659657699697) by Mihail Eric (who teaches Stanford's AI software engineering course, *The Modern Software Developer*) that captures the shift happening right now: how the daily role of a software engineer is evolving as AI becomes part of our routine.

Notice how quickly new engineering titles are taking over job boards?

1. **Forward-deployed engineer**
2. **Agent infrastructure engineer**
3. **Platform engineer**
4. **Product engineer**

Look at them through the loop above and a pattern shows up. Agent infrastructure and platform engineering sit on the system side. Product engineering sits on the product side. Forward-deployed engineering covers the whole loop: understanding a customer's domain, communicating with their teams, and designing a system that works inside their reality.

## 6. Early Proof Points

From my perspective, this is more than a passing trend on X or a rebranding of job titles. It points to where software engineering is headed.

For proof, look at Anthropic: they've already rolled out a [*Claude Forward Deployed Engineer*](https://anthropic-partners.skilljar.com/path/claude-fde) curriculum in their partner learning portal, alongside their piece [*"How Anthropic's Engineers Turn Ideas into AI Agents."*](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents) Both are worth a close look.

---

## Notes & Future Additions

- [ ] Takeaways from Anthropic's *Forward Deployed Engineer* path
- [ ] Breakdown of what these four emerging roles actually own day-to-day
- [ ] How to practise system and product thinking day to day
- [ ] Personal workflow changes & lessons learned in production
