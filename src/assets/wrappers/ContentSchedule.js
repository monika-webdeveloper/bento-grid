import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: var(--spacing-24);
  padding: var(--spacing-32);
  background-color: var(--purple-100);
  border-radius: 1rem;

  .illustration-container {
    width: 30.806rem;
    height: 27.291rem;
    overflow-y: hidden;
    img {
      width: 100%;
      height: 100%;
    }
  }
  h2 {
    font-size: var(--font-26);
    line-height: var(--spacing-24);
    letter-spacing: -6%;
    font-weight: var(-weight-500);
  }

  .paragraph-container p {
    font-size: var(--font-18);
    font-weight: 400;
    line-height: var(--spacing-20);
    text-align: center;
  }

  /* TABLET */

  @media (min-width: 768px) {
    min-width: 68.8rem;

    .illustration-container {
      width: 35.73rem;
      height: 31.882rem;
      img {
        width: 100%;
        height: 100%;
      }
    }

    .paragraph-container {
      max-width: 35.73rem;
    }
  }

  /* DESKTOP */

  @media (min-width: 1440px) {
    grid-column: 2/3;
    grid-row: 1/3;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 25.6rem;
    min-width: 25.6rem;
    width: 100%;
    height: 60.3rem;
    //gap: var(--spacing-300);
    //padding: var(--spacing-400);
    //background-color: var(--purple-100);
    //border-radius: 1rem;
    overflow: hidden;

    h2 {
      font-size: var(--font-32);
      line-height: 2.8rem;
      letter-spacing: -2px;
      font-weight: var(-weight-500);
    }

    .illustration-container {
      width: 35.73rem;
      height: 31.882rem;
      overflow: hidden;
      transform: translateX(8rem);
      img {
        width: 100%;
        height: 100%;
      }
    }

    .paragraph-container {
      p {
        text-align: start;
      }
    }
  }
`;
export default Wrapper;
