import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

function getImage(id: string): ImagePlaceholder {
  return PlaceHolderImages.find((img) => img.id === id) ?? PlaceHolderImages[0];
}

export const personalInfo = {
  name: "Jasmine Kaur",
  title: "Cloud Data Architect",
  summary: "I architect and build scalable, resilient, and secure data platforms in the cloud. My expertise lies in designing modern data stacks using technologies like GCP, Azure, dbt, and Snowflake to unlock data's full potential.",
  image: getImage("profile-picture"),
  socials: {
    linkedin: "https://linkedin.com/in/jasmine-kaur",
    github: "https://github.com/jasmine-kaur",
    email: "mailto:jasmine.kaur@email.com",
  },
  resumeUrl: "/jasmine-kaur-resume.pdf"
};

export const projects = [
  {
    title: "Enterprise Data Lakehouse on GCP",
    description: "Architected and led the implementation of a multi-petabyte scale Data Lakehouse using BigQuery, Google Cloud Storage, and Dataproc. Enabled self-service analytics and reduced TCO by 30%.",
    technologies: ["GCP", "BigQuery", "dbt", "Airflow", "Terraform"],
    githubUrl: "https://github.com/jasmine-kaur/gcp-lakehouse",
    image: getImage("project-1"),
  },
  {
    title: "Decentralized Data Mesh Platform",
    description: "Designed a decentralized data mesh architecture to empower domain-oriented data ownership and delivery. Implemented data product schemas, and established federated governance.",
    technologies: ["Data Mesh", "Snowflake", "dbt Core", "Kafka", "Python"],
    githubUrl: "https://github.com/jasmine-kaur/data-mesh-platform",
    image: getImage("project-2"),
  },
  {
    title: "Serverless Streaming Analytics on Azure",
    description: "Built a real-time analytics solution using Azure Functions, Event Hubs, and Stream Analytics. The serverless architecture provided massive scalability and cost-efficiency for IoT data ingestion.",
    technologies: ["Azure", "Serverless", "Event Hubs", "Stream Analytics", "Power BI"],
    githubUrl: "https://github.com/jasmine-kaur/azure-streaming",
    image: getImage("project-3"),
  },
];

export const skills = [
  { name: 'GCP' },
  { name: 'Azure' },
  { name: 'Snowflake' },
  { name: 'BigQuery' },
  { name: 'dbt' },
  { name: 'Terraform' },
  { name: 'Kubernetes' },
  { name: 'Data Architecture' },
  { name: 'Python' },
  { name: 'SQL' },
];

export const resume = {
  experience: [
    {
      company: "CloudData Innovations",
      role: "Lead Cloud Data Architect",
      period: "2021 - Present",
      description: "Defining cloud data strategy for enterprise clients. Leading a team of engineers to build next-generation data platforms. Specializing in multi-cloud and hybrid data solutions.",
    },
    {
      company: "Future Analytics",
      role: "Senior Data Engineer",
      period: "2018 - 2021",
      description: "Developed and optimized large-scale data pipelines on AWS. Migrated legacy systems to modern cloud-native architectures. Implemented data governance and quality frameworks.",
    },
  ],
  education: [
    {
      institution: "Global Tech University",
      degree: "M.S. in Cloud Computing",
      period: "2016 - 2018",
      description: "Focus on distributed systems and cloud architecture. Published paper on 'Cost Optimization Strategies for Big Data Workloads'.",
    },
    {
      institution: "University of Informatics",
      degree: "B.S. in Computer Engineering",
      period: "2012 - 2016",
      description: "Graduated Magna Cum Laude. Capstone project on building a distributed file system.",
    },
  ],
};

export const blogPosts = [
  {
    slug: "data-mesh-vs-data-lakehouse",
    title: "Data Mesh vs. Data Lakehouse: Which is Right for You?",
    date: "2024-05-20",
    author: "Jasmine Kaur",
    excerpt: "Two architectural paradigms are dominating the data conversation: Data Mesh and Data Lakehouse. But what's the difference, and how do you choose?",
    image: getImage("blog-1"),
    content: "<p>Two architectural paradigms are dominating the data conversation: Data Mesh and Data Lakehouse. But what's the difference, and how do you choose? This post breaks down the core concepts of each, exploring their strengths, weaknesses, and ideal use cases to help you make an informed decision for your organization.</p>"
  },
  {
    slug: "the-art-of-data-governance-in-the-cloud",
    title: "The Art of Data Governance in a Multi-Cloud World",
    date: "2024-04-18",
    author: "Jasmine Kaur",
    excerpt: "As organizations adopt multi-cloud strategies, data governance becomes exponentially more complex. This article presents a framework for unified data governance...",
    image: getImage("blog-2"),
    content: "<p>As organizations adopt multi-cloud strategies, data governance becomes exponentially more complex. This article presents a framework for unified data governance across AWS, GCP, and Azure. We'll cover identity management, access control, data lineage, and compliance automation techniques that work seamlessly across platforms.</p>"
  },
  {
    slug: "building-cost-effective-pipelines",
    title: "FinOps for Data: Building Cost-Effective and Performant Pipelines",
    date: "2024-03-05",
    author: "Jasmine Kaur",
    excerpt: "In the cloud, every query and data transfer has a cost. This post explores the principles of FinOps and how to apply them to data engineering...",
    image: getImage("blog-3"),
    content: "<p>In the cloud, every query and data transfer has a cost. This post explores the principles of FinOps and how to apply them to data engineering. Learn how to design pipelines that are not only powerful but also cost-optimized, using techniques like resource tagging, spot instances, and intelligent tiering.</p>"
  },
];
