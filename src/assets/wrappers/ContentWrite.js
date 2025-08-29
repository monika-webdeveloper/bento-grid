import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: var(--yellow-500);
  padding: var(--spacing-24);
  row-gap: var(--spacing-24);
  border-radius: var(--radius);

  .title-container h2 {
    font-size: var(--font-32);
    line-height: var(--spacing-28);
    font-weight: var(--weight-500);
    letter-spacing: -6%;
  }

  .image-container {
    width: 21.995rem;
    height: 22.25rem;
    img {
      width: 100%;
      height: 100%;
    }
  }

  /* TABLET */
  @media (min-width: 768px) {
    .title-container h2 {
      font-size: var(--font-36);
      line-height: var(--spacing-30);
      letter-spacing: var(--spacing-6);
      max-width: 25rem;
    }
  }

  /* DESKTOP */

  @media (min-width: 1200px) {
    height: 100%;
    justify-content: space-between;
    .title-container h2 {
      max-width: 22rem;
      font-size: var(--font-40);
      line-height: var(--spacing-36);
      letter-spacing: var(--spacing-2);
    }
  }
`;

export default Wrapper;
