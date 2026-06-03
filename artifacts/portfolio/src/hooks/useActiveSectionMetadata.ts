import { useEffect } from "react";

export function useActiveSectionMetadata() {
  useEffect(() => {
    const sections = ["hero", "about", "projects", "skills", "education", "contact"];
    
    const metaDescriptions: Record<string, string> = {
      hero: "Saksham Sharma — AI Engineer & Full Stack Builder. Building intelligent solutions combining AI and cloud technologies.",
      about: "About Saksham Sharma — AI Engineer from GLA University specializing in machine learning, cloud systems, and scalable intelligence.",
      projects: "Explore technical projects built by Saksham Sharma, including MisInfoX Fake News Detection and CogniGuard AI Scam Detection.",
      skills: "Technical expertise and skills of Saksham Sharma: Python, Machine Learning, Deep Learning, React, Node.js, and Cloud Architectures.",
      education: "Education background of Saksham Sharma, B.Tech CSE student at GLA University.",
      contact: "Get in touch with Saksham Sharma for project proposals, AI engineering collaborations, or engineering connections.",
    };

    const sectionTitles: Record<string, string> = {
      hero: "Saksham Sharma | AI Engineer",
      about: "Saksham Sharma | About Me",
      projects: "Saksham Sharma | Projects",
      skills: "Saksham Sharma | Technical Skills",
      education: "Saksham Sharma | Education",
      contact: "Saksham Sharma | Get in touch",
    };

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // Trigger when section is in active center view
      threshold: 0.05,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (sectionTitles[id]) {
            document.title = sectionTitles[id];
          }
          if (metaDescriptions[id]) {
            const metaDescriptionTag = document.querySelector('meta[name="description"]');
            if (metaDescriptionTag) {
              metaDescriptionTag.setAttribute("content", metaDescriptions[id]);
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
      observer.disconnect();
    };
  }, []);
}
