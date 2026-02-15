import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

function getImage(id: string): ImagePlaceholder {
  return PlaceHolderImages.find((img) => img.id === id) ?? PlaceHolderImages[0];
}

export const personalInfo = {
  name: "Alex Doe",
  title: "Data Engineer",
  summary: "A passionate Data Engineer with a knack for building robust data pipelines and deriving insights from complex datasets. Experienced in cloud technologies and big data frameworks, I thrive on transforming raw data into actionable intelligence.",
  image: getImage("profile-picture"),
  socials: {
    linkedin: "https://linkedin.com/in/alex-doe",
    github: "https://github.com/alex-doe",
    email: "mailto:alex.doe@email.com",
  },
  resumeUrl: "/alex-doe-resume.pdf"
};

export const projects = [
  {
    title: "Real-Time Analytics Dashboard",
    description: "Developed a real-time analytics platform for streaming data using Kafka, Spark Streaming, and a React-based frontend. The dashboard visualizes key metrics, enabling business users to make timely decisions.",
    technologies: ["Kafka", "Apache Spark", "React", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/alex-doe/real-time-analytics",
    image: getImage("project-1"),
  },
  {
    title: "Cloud Data Warehouse Migration",
    description: "Led the migration of an on-premise data warehouse to AWS Redshift. This involved designing the new architecture, creating ETL pipelines with AWS Glue, and ensuring data integrity throughout the process.",
    technologies: ["AWS Redshift", "AWS Glue", "S3", "Python", "SQL"],
    githubUrl: "https://github.com/alex-doe/dwh-migration",
    image: getImage("project-2"),
  },
  {
    title: "Machine Learning Pipeline Automation",
    description: "Built a scalable and automated machine learning pipeline using Airflow and Kubernetes. The system handles data preprocessing, model training, and deployment, significantly reducing the time to deploy new models.",
    technologies: ["Apache Airflow", "Kubernetes", "Scikit-learn", "Python", "Flask"],
    githubUrl: "https://github.com/alex-doe/ml-pipeline-automation",
    image: getImage("project-3"),
  },
];

export const skills = [
  { name: 'Python', proficiency: 95, fill: 'hsl(var(--chart-1))' },
  { name: 'SQL', proficiency: 90, fill: 'hsl(var(--chart-1))' },
  { name: 'Apache Spark', proficiency: 85, fill: 'hsl(var(--chart-1))' },
  { name: 'AWS', proficiency: 88, fill: 'hsl(var(--chart-2))' },
  { name: 'Docker', proficiency: 80, fill: 'hsl(var(--chart-2))' },
  { name: 'Kafka', proficiency: 75, fill: 'hsl(var(--chart-2))' },
  { name: 'Airflow', proficiency: 82, fill: 'hsl(var(--chart-2))' },
  { name: 'Data Modeling', proficiency: 92, fill: 'hsl(var(--chart-1))' },
];

export const resume = {
  experience: [
    {
      company: "Tech Solutions Inc.",
      role: "Senior Data Engineer",
      period: "2020 - Present",
      description: "Designed and maintained scalable data pipelines. Collaborated with data scientists to deploy machine learning models. Mentored junior engineers and led code review sessions.",
    },
    {
      company: "Data Insights Corp.",
      role: "Data Engineer",
      period: "2018 - 2020",
      description: "Built and managed ETL processes. Optimized database performance and queries. Developed data quality checks and monitoring systems.",
    },
  ],
  education: [
    {
      institution: "University of Technology",
      degree: "M.S. in Computer Science",
      period: "2016 - 2018",
      description: "Specialized in Data Science and Machine Learning. Thesis on 'Efficient Algorithms for Large-Scale Data Processing'.",
    },
    {
      institution: "State University",
      degree: "B.S. in Information Systems",
      period: "2012 - 2016",
      description: "Graduated with honors. President of the Data Analytics Club.",
    },
  ],
};

export const blogPosts = [
  {
    slug: "mastering-data-pipelines",
    title: "Mastering Data Pipelines: A Guide for Modern Data Engineers",
    date: "2024-05-15",
    author: "Alex Doe",
    excerpt: "In the world of data engineering, the pipeline is king. This post delves into the best practices for building robust, scalable, and maintainable data pipelines...",
    image: getImage("blog-1"),
    content: "<p>In the world of data engineering, the pipeline is king. This post delves into the best practices for building robust, scalable, and maintainable data pipelines. We'll cover everything from data ingestion and processing to monitoring and error handling.</p><h2>The Core Components</h2><p>A typical data pipeline consists of several key stages: ingestion, storage, processing/transformation, and serving. Understanding each component is crucial for building an effective system.</p><h3>Data Ingestion</h3><p>This is the entry point for your data. Whether it's batch data from files or real-time streams from services like Kafka, a solid ingestion layer is fundamental.</p><h3>Data Storage</h3><p>Choosing the right storage solution (e.g., data lakes like S3, or data warehouses like Redshift) depends on your specific needs for access patterns, scalability, and cost.</p><p>By focusing on these core principles, you can build data pipelines that are not only powerful but also resilient and easy to manage.</p>"
  },
  {
    slug: "the-rise-of-lakehouse-architecture",
    title: "The Rise of the Lakehouse: Combining the Best of Data Lakes and Warehouses",
    date: "2024-04-22",
    author: "Alex Doe",
    excerpt: "The traditional separation between data lakes and data warehouses is blurring. Enter the Lakehouse architecture, a new paradigm that promises to simplify data platforms...",
    image: getImage("blog-2"),
    content: "<p>The traditional separation between data lakes and data warehouses is blurring. Enter the Lakehouse architecture, a new paradigm that promises to simplify data platforms. This post explores what a Lakehouse is, its key benefits, and how technologies like Delta Lake are making it a reality.</p><h2>Why a Lakehouse?</h2><p>Data Lakes offer cheap, scalable storage but lack transactional support and data quality enforcement. Data Warehouses provide reliability and performance but can be expensive and less flexible. The Lakehouse aims to provide the best of both worlds.</p><p>By implementing a transactional layer on top of standard open file formats in a data lake, you can achieve warehouse-like features without sacrificing the flexibility and low cost of a data lake.</p>"
  },
  {
    slug: "data-modeling-for-analytics",
    title: "Data Modeling for Analytics: From Star Schema to Data Vault",
    date: "2024-03-10",
    author: "Alex Doe",
    excerpt: "Effective data modeling is the foundation of high-performance analytics. This post compares two popular modeling techniques: the classic star schema and the more modern Data Vault.",
    image: getImage("blog-3"),
    content: "<p>Effective data modeling is the foundation of high-performance analytics. This post compares two popular modeling techniques: the classic star schema and the more modern Data Vault. We'll discuss the pros and cons of each and when to use them.</p><h2>Star Schema</h2><p>The star schema is a mature, simple, and effective model for many BI and analytics use cases. It's characterized by a central fact table surrounded by dimension tables.</p><h2>Data Vault</h2><p>Data Vault is designed for agility and scalability in enterprise data warehousing. It separates business keys, their relationships, and their descriptive attributes into hubs, links, and satellites. This makes it more adaptable to changing business requirements.</p>"
  },
];
