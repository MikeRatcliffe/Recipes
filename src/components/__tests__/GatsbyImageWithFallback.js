import React from "react";
import { render } from "@testing-library/react";
import { mockData } from "gatsby";
import { checkImage } from "../../../testing/test-helpers";
import "@testing-library/jest-dom";

import GatsbyImageWithFallback from "../GatsbyImageWithFallback";

describe("GatsbyImageWithFallback component", () => {
  beforeEach(() => {
    jest.spyOn(console, "error");
    console.error.mockImplementation(() => null);

    jest.clearAllMocks();
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  it("no image passed renders fallback", async () => {
    const { imageNotFound } = mockData;

    render(<GatsbyImageWithFallback />);

    await checkImage({ role: "img", image: imageNotFound, title: "" });
  });

  it("image attributes are correct", async () => {
    const { markdownRemark: recipe } = mockData;
    const { recipe_img, title } = recipe.frontmatter;
    const role = "img";

    render(
      <GatsbyImageWithFallback
        image={recipe_img}
        alt={title}
        className={role}
      />
    );

    await checkImage({ role, image: recipe_img, title });
  });
});
