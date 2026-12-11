import React from "react";
import PropTypes from "prop-types";
import { GatsbyImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql } from "gatsby";

const GatsbyImageWithFallback = ({
  image,
  className = "",
  alt = "",
  ...props
}: IImage) => {
  const data: GraphQL.imageNotFound = useStaticQuery(graphql`
    query GatsbyImageWithFallback {
      imageNotFound: file(name: { in: "image-not-found" }) {
        childImageSharp {
          gatsbyImageData(quality: 100, layout: CONSTRAINED)
        }
      }
    }
  `);

  const imageData =
    image?.childImageSharp?.gatsbyImageData ??
    data.imageNotFound?.childImageSharp?.gatsbyImageData;

  if (!imageData) {
    console.error(`Image missing or invalid in ${alt}`);
    return null;
  }

  return (
    <GatsbyImage {...props} image={imageData} alt={alt} className={className} />
  );
};

GatsbyImageWithFallback.propTypes = {
  alt: PropTypes.string,
  data: PropTypes.object,
  image: PropTypes.object,
  className: PropTypes.string,
};

export default GatsbyImageWithFallback;
