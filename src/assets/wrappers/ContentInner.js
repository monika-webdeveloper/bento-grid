import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: var(--spacing-32);

  .left {
    display: flex;
    width: 100%;
    flex-direction: column;
    border-radius: var(--radius);
    padding: var(--spacing-16);
    gap: var(--spacing-16);
    background-color: var(--white);

    h2 {
      font-size: var(--font-26);
      line-height: var(--spacing-24);
      letter-spacing: var(--spacing-6);
      font-weight: var(--weight-500);
    }
  }

  .illustrations-container {
    width: 31.608rem;
    height: 6.654rem;
    align-self: center;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .right {
    display: flex;
    width: 100%;
    gap: var(--spacing-16);
    flex-direction: column;
    height: 21.625rem;
    overflow: hidden;
    padding: var(--spacing-16) var(--spacing-16) 0 var(--spacing-16);
    background-color: var(--yellow-500);
    border-radius: var(--radius);

    h2 {
      font-size: var(--font-26);
      line-height: var(--spacing-24);
      letter-spacing: var(--spacing-6);
      font-weight: var(--weight-500);
    }
  }

  .illustration-container {
    width: 20.8rem;
    height: 15.7rem;
    img {
      width: 100%;
      height: 100%;
      display: block;
    }
  }

  /* TABLET */

  @media (min-width: 768px) {
    flex-direction: row;
    width: 100%;

    h2 {
      font-size: var(--font-28);
      line-height: 2.6rem;
      letter-spacing: -4%;
    }

    .left {
      padding: var(--spacing-24);
      justify-content: space-between;
      min-width: 32.7rem;
      width: 100%;

      h2 {
        max-width: 20rem;
      }
    }

    .right {
      width: 100%;
      min-width: 32.7rem;
    }
  }

  /* DESKTOP */
  @media (min-width: 1440px) {
    grid-column: 1/2;
    grid-row: 2/3;
    max-width: 54.4rem;
    width: 100%;
    height: 24.7rem;

    .left {
      overflow: hidden;
      justify-content: flex-start;
      height: 24.7rem;
      min-width: 25.6rem;
      h2 {
        max-width: 16rem;
      }
    }

    h2 {
      font-size: var(--font-32);
      line-height: var(--spacing-28);
      letter-spacing: var(--spacing-2);
    }

    .illustrations-container {
      align-self: flex-start;
    }

    .right {
      overflow: hidden;
      height: 100%;
      min-width: 25.6rem;
      padding: var(--spacing-24) var(--spacing-24) 0 var(--spacing-24);
      gap: var(--spacing-16);
    }

    .illustration-container {
      width: 20.8rem;
      height: 15.7rem;
      img {
        transform: translateY(1.7rem);
        width: 100%;
        height: 100%;
        display: block;
      }
    }
  }
`;

export default Wrapper;
