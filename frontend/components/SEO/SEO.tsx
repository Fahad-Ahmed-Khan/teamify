import Head from "next/head";

interface SEOProps {
  title: string;
  description?: string;
}

const SEO = ({ title, description }: SEOProps) => {
  return (
    <Head>
      <title>{title} | Talent Bridge</title>
      <meta
        name="description"
        content={description || "Default site description"}
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="UTF-8" />
    </Head>
  );
};

export default SEO;
