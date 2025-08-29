import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: var(--spacing-32);
  gap: var(--spacing-24);
  background-color: var(--yellow-100);
  border-radius: var(--radius);

  .title-container {
    h2 {
      font-size: var(--font-32);
      line-height: var(--spacing-28);
      letter-spacing: var(--spacing-6);
      font-weight: var(--weight-500);

      span {
        color: var(--purple-500);
        font-style: italic;
      }
    }
  }

  .image-container {
    width: 19.047rem;
    height: 9.035rem;
    img {
      width: 100%;
      height: 100%;
    }
  }

  /* TABLET  */

  @media (min-width: 768px) {
    justify-content: center;
    padding: var(--spacing-24);
    .title-container h2 {
      font-size: var(--font-36);
      line-height: var(--spacing-30);
    }
  }

  /* DESKTOP */

  @media (min-width: 1440px) {
    padding: var(--spacing-32);
    min-height: 41.5rem;
    height: 100%;

    .title-container h2 {
      font-size: var(--font-40);
      line-height: var(--spacing-36);
      letter-spacing: var(--spacing-2);
    }
  }
`;

export default Wrapper;
