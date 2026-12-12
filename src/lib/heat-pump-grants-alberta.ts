import { emailHref, phoneHref, site } from "./site";

export const heatPumpGrantsPage = {
  path: "/heat-pump-grants-alberta" as const,
  title: "Heat Pump Grants in Alberta (2026): What's Open | net0",
  description:
    "Alberta has no provincial heat pump grant. See what's open in Calgary, the 2027 federal rebate up to $10,000, CEIP loans and how to avoid rebate scams.",
  h1: "Heat Pump Grants in Alberta (2026): What's Actually Available",
  ogTitle: "Heat Pump Grants in Alberta (2026): What's Actually Available",
  ogDescription:
    "No provincial grant. A federal rebate of up to $10,000 opens in early 2027, and Calgary's CEIP loan reopens Jan 26, 2027. Here's every program, checked Dec 2026.",
  publishedOn: "2026-12-12",
  cardTitle: "Heat Pump Grants in Alberta (2026)",
  cardCategory: "Grants",
  cardDate: "December 2026",
  cardReadTime: "9 min read",
  updatedLine:
    "**Last updated: December 2026** (programs checked against official pages on December 12, 2026)",
  shortAnswer:
    "**Short answer:** Alberta has no provincial heat pump grant, and no heat pump rebate is open to apply for today. The federal National Heat Pump Rebate pays $2,000, or up to $10,000 for lower-income households, and its portal is expected to open in early 2027. Heat pumps installed on or after November 1, 2026 may qualify retroactively. In Calgary, the only money on the table is CEIP financing, a property-tax loan whose next intake is January 26, 2027.",
};

export const heatPumpGrantsFaqs = [
  {
    question: "Is there a heat pump rebate in Alberta right now?",
    answer:
      "No. Alberta has no provincial heat pump rebate, and the federal rebate is not open for applications yet. The federal National Heat Pump Rebate is expected to open in early 2027, and heat pumps installed on or after November 1, 2026 may be eligible once it does. In Calgary, the only program is CEIP financing, a property-tax loan, with its next intake on January 26, 2027.",
  },
  {
    question: "How much is the National Heat Pump Rebate, and when can I apply?",
    answer:
      "It pays $2,000, or up to $10,000 if your after-tax household income is at or below your province's threshold. The online portal is expected to open in early 2027, and the dates and rules can still change. In Alberta the $10,000 tier applies at or below $50,816 for one person, $99,476 for two, $123,446 for three, $145,019 for four and $152,210 for five or more.",
  },
  {
    question: "Can I get the rebate for a heat pump I install this winter?",
    answer:
      "Possibly, if it goes in on or after November 1, 2026. The heat pump must be on the eligible product list, bought from and installed by an HVAC contractor, and you must own the home. Keep every invoice, proof of payment and installation record, because you apply after launch and no money is paid until applications are approved.",
  },
  {
    question: "Does Calgary have a heat pump grant?",
    answer:
      "No cash heat pump grant is open in Calgary. The City's Clean Energy Improvement Program (CEIP) is financing instead, lending up to $50,000 at an estimated 6.00% to 6.10% over up to 20 years, repaid on your property tax bill. Residential intake is closed, and Alberta Municipalities lists the next intake as January 26, 2027.",
  },
  {
    question: "Is the Canada Greener Homes Grant still available in Alberta?",
    answer:
      "No. The Canada Greener Homes Grant is closed, and its last day to submit documents was December 31, 2025. The Canada Greener Homes Loan is also closed to new applications. The Oil to Heat Pump Affordability program stopped taking Alberta applications on July 31, 2026.",
  },
  {
    question: "Does CEIP pay for a heat pump?",
    answer:
      "No, CEIP lends the money and you pay it back. It can finance an ENERGY STAR air-source heat pump that meets at least 50% of your home's design heating load, has an AHRI reference number and is installed by a CEIP qualified contractor. Your application must be approved before any work starts, or the project is not eligible.",
  },
  {
    question: "Will a heat pump lower my heating bill in Calgary?",
    answer:
      "Usually not if it replaces a gas furnace. Alberta natural gas is cheap, and the Government of Canada itself says switching from gas may not reduce your heating bill. A heat pump makes the most sense where it also replaces an air conditioner, runs alongside a furnace as a hybrid, or replaces electric heat.",
  },
  {
    question: "Can solar panels power a heat pump in Alberta?",
    answer:
      "Yes, over a year solar can offset a large share of a heat pump's electricity, but not all of it in midwinter. Your roof produces the least in December and January, when the heat pump works hardest. If you plan to add a heat pump, tell your solar installer before the system is sized, because Alberta micro-generation applications need evidence for future load.",
  },
] as const;

export type GrantsBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: readonly string[] }
  | { kind: "h3"; text: string }
  | { kind: "table"; headers: readonly string[]; rows: readonly (readonly string[])[] };

export type GrantsSection = {
  heading: string;
  blocks: readonly GrantsBlock[];
};

const programHeaders = ["Program", "Status", "Amount", "Who qualifies", "Source"] as const;

export const heatPumpGrantsSections: readonly GrantsSection[] = [
  {
    heading: "Heat pump programs in Alberta at a glance",
    blocks: [
      {
        kind: "table",
        headers: programHeaders,
        rows: [
          [
            "National Heat Pump Rebate (federal)",
            "Not open yet. Portal expected early 2027. Installs from Nov 1, 2026 may apply retroactively.",
            "$2,000, or up to $10,000 (not more than the installed cost)",
            "Homeowners. The higher tier needs household after-tax income at or below the Alberta threshold.",
            "[canada.ca](https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html)",
          ],
          [
            "Calgary CEIP",
            "Residential intake closed. Next intake Jan 26, 2027.",
            "Loan up to $50,000, est. 6.00-6.10%, up to 20 years",
            "Owners of low-rise homes in Calgary, using a qualified contractor",
            "[calgary.ca](https://www.calgary.ca/environment/programs/clean-energy-improvement-program.html), [ceip.abmunis.ca](https://ceip.abmunis.ca/measure/air-source-heat-pump/)",
          ],
          [
            "Calgary Home Upgrades Program",
            "Waitlisting",
            "Free upgrades (furnaces, insulation and more; heat pumps are not listed)",
            "Income-qualified Calgarians, homes built before 1998",
            "[homeupgradesprogram.ca](https://www.homeupgradesprogram.ca/home-upgrades)",
          ],
          [
            "Oil to Heat Pump Affordability",
            "Closed July 31, 2026",
            "Up to $10,000",
            "Oil-heated homes, income at or below median",
            "[canada.ca](https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/oil-heat-pump-affordability-program.html)",
          ],
          [
            "Canada Greener Homes Grant and Loan",
            "Closed",
            "None",
            "None",
            "[canada.ca](https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative.html)",
          ],
          [
            "Greener Homes Affordability Program",
            "Not available in Alberta",
            "Free retrofits where offered",
            "Low-to-median income, in participating provinces",
            "[canada.ca](https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-affordability-program.html)",
          ],
          [
            "Alberta provincial heat pump rebate",
            "None",
            "None",
            "None listed",
            "[ucahelps.alberta.ca](https://ucahelps.alberta.ca/residential/renewable-energy/renewable-energy-grants-and-programs/)",
          ],
        ],
      },
      {
        kind: "p",
        text: "Elsewhere in Alberta, Edmonton's CEIP is open at 6.00% ([edmonton.ca](https://www.edmonton.ca/city_government/environmental_stewardship/clean-energy-improvement-program)), and Medicine Hat pays $1,500 for an air-source heat pump with a December 15, 2026 deadline ([medicinehat.ca](https://www.medicinehat.ca/home-property-utilities/utilities/hat-smart/existing-homes-incentive-program/heating-cooling-and-ventilation/)).",
      },
    ],
  },
  {
    heading: "The one rebate worth planning around: the National Heat Pump Rebate",
    blocks: [
      {
        kind: "p",
        text: "Ottawa is putting $2 billion behind this program through March 2034. These details are from the [Government of Canada](https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html) and are still subject to change.",
      },
      {
        kind: "ul",
        items: [
          "**Amount:** $2,000, or up to $10,000 for below-median households, never more than your total installation cost.",
          "**Alberta income thresholds for the $10,000 tier (after-tax household income):** $50,816 for 1 person, $99,476 for 2, $123,446 for 3, $145,019 for 4, $152,210 for 5 or more.",
          "**Who:** you own the home. It does not have to be your primary residence. One rebate per household.",
          "**The equipment:** the heat pump must be on the eligible product list by AHRI number, bought from and installed by an HVAC contractor, and able to heat the whole home.",
          "**Not eligible:** addresses that already received Greener Homes Grant or Oil to Heat Pump Affordability money for a heat pump.",
          "**Apply yourself:** contractors and third parties cannot apply for you.",
          "**No guarantee:** funding is confirmed only when your application is approved, and nothing is paid before the portal opens.",
        ],
      },
      {
        kind: "p",
        text: "If you install between now and launch, keep every invoice, proof of payment and installation record. You will have to finish the application within 6 months of the installation date.",
      },
    ],
  },
  {
    heading: "Heat pump grants in Calgary: what you can actually use",
    blocks: [
      {
        kind: "p",
        text: "**CEIP is a loan, not a grant.** [Calgary's program](https://www.calgary.ca/environment/programs/clean-energy-improvement-program.html) finances up to 100% of project costs to a maximum of $50,000. The rate is fixed when you sign (the City estimates 6.00-6.10%), and you repay over up to 20 years on your property tax bill. For a heat pump, the [CEIP rules](https://ceip.abmunis.ca/measure/air-source-heat-pump/) require an ENERGY STAR unit that meets at least 50% of the home's design heating load, has an AHRI reference number and is installed by a CEIP qualified contractor. You also need an EnerGuide home evaluation, and approval must come before work starts.",
      },
      { kind: "h3", text: "What a heat pump costs to run in Calgary" },
      {
        kind: "p",
        text: "Most marketing skips this part. Alberta's default electricity rate for ENMAX customers is 12.06 cents/kWh until December 31, 2026, then 10.85 cents/kWh from January 1, 2027 to the end of 2028. Alberta's December 2026 regulated gas rate in ATCO Gas areas is $1.823 per GJ. Both rates exclude delivery and billing charges ([Utilities Consumer Advocate](https://ucahelps.alberta.ca/utility-choices/current-rates-and-pricing/default-rates/)).",
      },
      {
        kind: "p",
        text: "One GJ is about 277.8 kWh. At 10.85 cents and a seasonal efficiency of 2.0 to 3.0, a heat pump's electricity costs roughly $10 to $15 per GJ of heat, versus about $1.92 for a 95%-efficient furnace on gas energy charges alone. That is net0's arithmetic on published rates, not a quote.",
      },
      {
        kind: "p",
        text: "Delivery charges narrow the gap but do not close it. One Calgary estimate puts a cold-climate heat pump at about $2,700 a year against about $500 for a gas furnace, plus about $500 in fixed gas charges, for a typical older 1,600 sq ft home ([AuditYourHome](https://audityourhome.ca/heat-pumps/vs-gas-furnace/)). The Government of Canada says the same thing in plainer words: switching from natural gas [may not decrease heating bills](https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html).",
      },
      {
        kind: "p",
        text: "So in Calgary, a heat pump pays off in other ways: it replaces your [air conditioner](/air-conditioning-calgary), runs alongside the furnace as a hybrid on mild days, or replaces electric heat.",
      },
      {
        kind: "p",
        text: "The energy-charge comparison is written out in [heat pump vs gas furnace in Calgary](/heat-pump-vs-gas-furnace-calgary).",
      },
    ],
  },
  {
    heading: "Heat pump and solar: how they fit in Alberta",
    blocks: [
      {
        kind: "p",
        text: "A heat pump adds electricity use, and solar can offset it, with a limit. Solar output peaks in summer and heating demand peaks in winter. Over a year the panels can offset a large share of the heat pump's electricity, but in the coldest weeks you will still buy from the grid.",
      },
      {
        kind: "p",
        text: "Sizing matters under Alberta's micro-generation rules. A system is meant to cover your existing annual consumption, and the [Alberta Utilities Commission](https://www.auc.ab.ca/micro-generation-faq/) says wire owners need evidence before future load counts, such as permits, proof of purchase or installation. Solar Alberta's [summary of wire-owner guidance](https://solaralberta.ca/2023/07/13/heat-pumps-solar-system-specifics/) (2023) says a heat pump can be counted up front when it runs without a primary gas furnace, with proof of installation and a consumption calculation. If a gas furnace stays as a primary source, a year of bills showing the heat pump's electricity use is the usual route. Confirm the current rule with your wire owner.",
      },
      {
        kind: "p",
        text: "Decide on the heat pump before the solar system is sized. net0 installs [solar in Calgary](/solar-panels-calgary) and quotes [cold-climate heat pump installation](https://gonet0.ca/heat-pump-calgary) as a separate scope, with the winter solar math shown instead of assumed.",
      },
    ],
  },
  {
    heading: 'How to avoid heat pump "rebate" scams',
    blocks: [
      {
        kind: "p",
        text: "The rebate is not open yet, so anyone claiming to have secured it for you is wrong. Watch for:",
      },
      {
        kind: "ul",
        items: [
          "**Door-to-door or cold-call sales.** Unsolicited door-to-door sales of furnaces, air conditioners, water heaters and energy audits are [banned in Alberta](https://www.alberta.ca/door-to-door-sales-ban). Environment and Climate Change Canada says it never goes door to door or makes marketing calls about heating equipment.",
          '**"We\'ll apply for you."** Contractors cannot submit National Heat Pump Rebate applications. Only the homeowner can.',
          "**A guaranteed amount.** Funding is not guaranteed until your own application is approved.",
          '**Social media "government rebate" ads.** Alberta\'s Consumer Investigations Unit has [warned](https://www.alberta.ca/consumer-alerts) about an unlicensed prepaid contractor that used Facebook ads suggesting people qualified for government rebates.',
        ],
      },
      {
        kind: "p",
        text: "Ask any installer to put the make, model and AHRI number on the quote. If you were targeted, call Alberta Consumer Protection at 1-877-427-4088. If someone claims to represent the federal rebate, email PNRT-NHPR@ec.gc.ca.",
      },
    ],
  },
];

export const heatPumpGrantsNextStep = `Get a written quote that names the equipment, the AHRI number and the backup heat, and do not count a rebate that is not open. If you also want solar, net0 can scan your roof for free and size the system around the new electric load. Call [403-917-2240](${phoneHref()}), email [${site.email}](${emailHref()}) or visit [gonet0.ca](${site.url}).`;

export const heatPumpGrantsAddress = "**net0**, 4121 23b St NE Unit 4121, Calgary, AB T2E 7V9";

export const heatPumpGrantsSources = [
  "[National Heat Pump Rebate](https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits.html) and [eligibility details](https://www.canada.ca/en/environment-climate-change/campaigns/one-million-home-energy-retrofits/supplemental-eligibility-program-details.html), Government of Canada",
  "[Oil to Heat Pump Affordability program](https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/oil-heat-pump-affordability-program.html) and [Canada Greener Homes Initiative](https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative.html), Government of Canada",
  "[Residential CEIP](https://www.calgary.ca/environment/programs/clean-energy-improvement-program.html), City of Calgary; [CEIP air-source heat pump rules](https://ceip.abmunis.ca/measure/air-source-heat-pump/), Alberta Municipalities",
  "[Default rates](https://ucahelps.alberta.ca/utility-choices/current-rates-and-pricing/default-rates/) and [renewable energy programs](https://ucahelps.alberta.ca/residential/renewable-energy/renewable-energy-grants-and-programs/), Utilities Consumer Advocate",
  "[Micro-generation FAQ](https://www.auc.ab.ca/micro-generation-faq/), Alberta Utilities Commission",
  "[Door-to-door energy sales ban](https://www.alberta.ca/door-to-door-sales-ban) and [consumer alerts](https://www.alberta.ca/consumer-alerts), Government of Alberta",
] as const;
