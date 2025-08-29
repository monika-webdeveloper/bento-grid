import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: var(--spacing-24);
  background-color: var(--purple-500);
  gap: var(--spacing-40);
  border-radius: var(--radius);

  .illustration-container {
    width: 22.768rem;
    height: 20.022rem;
    img {
      width: 100%;
      height: 100%;
    }
  }

  h2 {
    color: var(--white);
    font-size: var(--font-32);
    line-height: var(--spacing-28);
    font-weight: var(--weight-500);
    letter-spacing: -6%;
    text-align: center;
    max-width: 24rem;
  }

  /*  TABLET  */

  @media (min-width: 768px) {
    flex-direction: row;
    gap: var(--spacing-500);
    justify-content: center;

    h2 {
      text-align: start;
    }
  }

  /* DESKTOP */

  @media (min-width: 1440px) {
    justify-content: start;
    min-width: 54.4rem;
    width: 100%;

    h2 {
      font-size: var(--font-40);
      line-height: var(--spacing-36);
      letter-spacing: var(--spacing-2);
    }
  }
`;

export default Wrapper;
