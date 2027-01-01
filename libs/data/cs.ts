// Static content for the CS page.

export const notices = [
  {
    no: 1,
    event: true,
    title: "Register to use and get discounts",
    date: "01.03.2024",
  },
  {
    no: 2,
    event: false,
    title: "It's absolutely free to upload and trade properties",
    date: "31.03.2024",
  },
];

export const faqCategories = [
  { value: "property", label: "Property" },
  { value: "payment", label: "Payment" },
  { value: "buyers", label: "For Buyers" },
  { value: "agents", label: "For Agents" },
  { value: "membership", label: "Membership" },
  { value: "community", label: "Community" },
  { value: "other", label: "Other" },
];

export const faqs: Record<string, { subject: string; content: string }[]> = {
  property: [
    {
      subject: "Are the properties displayed on the site reliable?",
      content: "of course we only have verified properties",
    },
    {
      subject: "What types of properties do you offer?",
      content: "We offer single-family homes, condos, townhouses, apartments, and penthouses",
    },
    {
      subject: "How can I search for properties on your website?",
      content: "Simply use our search bar to enter location, price range, bedrooms/bathrooms, and property type.",
    },
    {
      subject: "Do you provide assistance for first-time homebuyers?",
      content: "Yes, we guide you through the process and help find suitable financing.",
    },
    {
      subject: "What should I consider when buying a property?",
      content: "Location, condition, size, amenities, and future development plans.",
    },
    {
      subject: "How long does the home-buying process typically take?",
      content: "Usually 3 to 6 days, depending on various factors.",
    },
    {
      subject: "What happens if I encounter issues with the property after purchase?",
      content: "We offer post-purchase support to address any concerns promptly.",
    },
    {
      subject: "Do you offer properties in specific neighborhoods?",
      content: "Yes, we have listings in various neighborhoods based on your preferences.",
    },
    {
      subject: "Can I sell my property through your website?",
      content: "Absolutely, we provide services for selling properties as well.",
    },
    {
      subject: "What if I need help understanding legal aspects of property purchase?",
      content: "Our team can provide basic guidance and recommend legal professionals if needed.",
    },
  ],
  payment: [
    {
      subject: "How can I make the payment?",
      content: "you make the payment through an agent!",
    },
    {
      subject: "Are there any additional fees for using your services?",
      content: "No, our services are free for buyers. Sellers pay a commission upon successful sale.",
    },
    {
      subject: "Is there an option for installment payments?",
      content: "Yes, we offer installment payment plans for certain properties. Please inquire for more details.",
    },
    {
      subject: "Is my payment information secure on your website?",
      content:
        "Yes, we use industry-standard encryption technology to ensure the security of your payment information.",
    },
    {
      subject: "Can I make payments online through your website?",
      content: "Yes, you can securely make payments online through our website's payment portal.",
    },
    {
      subject: "What happens if there's an issue with my payment?",
      content: "If you encounter any issues with your payment, please contact our support team for assistance.",
    },
    {
      subject: "Do you offer refunds for payments made?",
      content:
        "Refund policies vary depending on the circumstances. Please refer to our refund policy or contact us for more information.",
    },
    {
      subject: "Are there any discounts or incentives for early payments?",
      content:
        "We occasionally offer discounts or incentives for early payments. Check our promotions or contact us for current offers.",
    },
    {
      subject: "How long does it take for payments to be processed?",
      content:
        "Payment processing times vary depending on the payment method used. Typically, credit/debit card payments are processed instantly",
    },
    {
      subject: "Are there penalties for late payments?",
      content:
        "Late payment penalties may apply depending on the terms of your agreement. Please refer to your contract or contact us for details.",
    },
  ],
  buyers: [
    {
      subject: "What should buyers pay attention to?",
      content: "Buyers should check and decide whether the property they want to buy or rent is actually suitable!",
    },
    {
      subject: "How can I determine if a property is within my budget?",
      content:
        "Calculate your budget by considering your income, down payment, and potential mortgage payments. Our agents can assist you within your budget.",
    },
    {
      subject: "What documents do I need to provide when purchasing a property?",
      content:
        "You'll typically need identification, proof of income, bank statements, and any necessary loan documentation. Our team will guide you through.",
    },
    {
      subject: "What factors should I consider when choosing a neighborhood?",
      content:
        "Consider factors such as location, safety, schools, amenities, transportation, and future development plans.",
    },
    {
      subject: "Can I negotiate the price of a property?",
      content:
        "Yes, you can negotiate the price of a property. Our agents will assist you in making competitive offers and negotiating terms with the seller.",
    },
    {
      subject: "What are some red flags to watch out for when viewing properties?",
      content:
        "Watch out for signs of structural damage, water damage, mold, outdated systems, and undesirable neighborhood conditions.",
    },
    {
      subject: "Do you provide assistance with property inspections?",
      content:
        "Yes, we can recommend reputable inspectors and accompany you during property inspections to identify any potential issues.",
    },
    {
      subject: "How long does it typically take to find the right property?",
      content:
        "The timeframe varies depending on your preferences and market conditions. Our agents will work diligently to find the right property as quickly as possible.",
    },
    {
      subject: "What are the advantages of using a real estate agent when buying a property?",
      content:
        "Real estate agents provide expertise, negotiation skills, and guidance throughout the buying process, ultimately saving you time and hassle.",
    },
    {
      subject: "What happens if I change my mind about a property after making an offer?",
      content:
        "Depending on the terms of the offer and the stage of the transaction, you may have options to withdraw your offer.",
    },
  ],
  agents: [
    {
      subject: "What do I need to do if I want to become an agent?",
      content:
        "If you really decide to become an agent, you should read our terms and conditions and contact the admin!",
    },
    {
      subject: "What qualifications do I need to become a real estate agent?",
      content: "Complete pre-licensing course, pass licensing exam, meet state requirements.",
    },
    {
      subject: "How do I find clients as a new real estate agent?",
      content: "Build network, use online/offline marketing, join reputable brokerage.",
    },
    {
      subject: "What are some effective marketing strategies for selling properties?",
      content: "Use social media, online platforms, networking events, and direct mail.",
    },
    {
      subject: "How do I handle negotiations with buyers and sellers?",
      content: "Develop strong negotiation skills, understand market trends, represent client interests.",
    },
    {
      subject: "What should I do to stay updated with market trends and changes?",
      content: "Attend industry events, follow real estate news, participate in training.",
    },
    {
      subject: "How do I handle difficult clients or situations?",
      content:
        "Approach with professionalism, empathy, and patience. Listen actively, address issues collaboratively.",
    },
    {
      subject: "What tools and technologies should I utilize as a real estate agent?",
      content: "Use CRM software, virtual tours, digital marketing tools, and mobile apps.",
    },
    {
      subject: "How do I ensure compliance with real estate laws and regulations?",
      content: "Stay updated with laws, attend education courses, consult legal professionals.",
    },
    {
      subject: "What strategies can I use to grow my real estate business?",
      content: "Build relationships, provide exceptional service, seek referrals, and continuously improve skills.",
    },
  ],
  membership: [
    {
      subject: "Do you have a membership service on your site?",
      content: "membership service is not available on our site yet!",
    },
    {
      subject: "What are the benefits of becoming a member on your website?",
      content: "We currently do not offer membership benefits, but stay tuned for updates on any future offerings.",
    },
    {
      subject: "Is there a fee associated with becoming a member?",
      content: "As membership services are not available, there are no associated fees at this time.",
    },
    {
      subject: "Will membership provide access to exclusive content or features?",
      content: "We don't currently have membership-exclusive content or features.",
    },
    {
      subject: "How can I sign up for a membership on your site?",
      content: "As of now, we do not have a sign-up process for memberships.",
    },
    {
      subject: "Do members receive discounts on property listings or services?",
      content: "Membership discounts are not part of our current offerings.",
    },
    {
      subject: "Are there plans to introduce a membership program in the future?",
      content:
        "While we can't confirm any plans at this time, we're always exploring ways to enhance our services for users.",
    },
    {
      subject: "What kind of content or benefits can members expect if a membership program is introduced?",
      content: "We're evaluating potential benefits and features, but specifics are not available yet.",
    },
    {
      subject: "Do you offer a premium membership option on your platform?",
      content: "Currently, we do not provide a premium membership option.",
    },
    {
      subject: "Will membership grant access to exclusive deals or discounts?",
      content: "Membership perks, including deals or discounts, are not available at this time.",
    },
  ],
  community: [
    {
      subject: "What should I do if there is abusive or criminal behavior in the community section?",
      content: "If you encounter this situation, please report it immediately or contact the admin!",
    },
    {
      subject: "How can I participate in the community section of your website?",
      content: "Create an account and engage in discussions.",
    },
    {
      subject: "Are there guidelines for posting?",
      content: "Yes, follow our community guidelines.",
    },
    {
      subject: "What should I do if I encounter spam or irrelevant posts?",
      content: "Report them to the admin.",
    },
    {
      subject: "Can I connect with other members outside of the community section?",
      content: "Currently, no.",
    },
    {
      subject: "Can I share personal experiences or recommendations?",
      content: "Yes, if relevant you can share personal experiences and recommendations.",
    },
    {
      subject: "How can I ensure privacy?",
      content: "Avoid sharing sensitive information.",
    },
    {
      subject: "How can I contribute positively?",
      content: "Respect others and engage constructively.",
    },
    {
      subject: "What if I notice misinformation?",
      content: "Provide correct information or report to the admin.",
    },
    {
      subject: "Are there moderators?",
      content: "Yes, we have moderators.",
    },
  ],
  other: [
    {
      subject: "Who should I contact if I want to buy your site?",
      content: "We have no plans to sell the site at this time!",
    },
    {
      subject: "Can I advertise my services on your website?",
      content: "We currently do not offer advertising opportunities on our site.",
    },
    {
      subject: "Are there sponsorship opportunities available on your platform?",
      content: "At this time, we do not have sponsorship opportunities.",
    },
    {
      subject: "Can I contribute guest posts or articles to your website?",
      content: "We're not accepting guest posts or articles at the moment.",
    },
    {
      subject: "Is there a referral program for recommending your website to others?",
      content: "We don't have a referral program in place currently.",
    },
    {
      subject: "Do you offer affiliate partnerships for promoting your services?",
      content: "Affiliate partnerships are not available at this time.",
    },
    {
      subject: "Can I purchase merchandise related to your website?",
      content: "We don't have merchandise available for purchase.",
    },
    {
      subject: "Are there any job openings or opportunities to work with your team?",
      content: "Currently, we do not have any job openings or opportunities available.",
    },
    {
      subject: "Do you host events or webinars related to real estate?",
      content: "We're not hosting events or webinars at this time.",
    },
    {
      subject: "Can I request custom features or functionalities for your website?",
      content: "We're not accepting requests for custom features or functionalities.",
    },
  ],
};
