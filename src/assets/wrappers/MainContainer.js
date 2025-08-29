import styled from "styled-components";

const Wrapper = styled.section`
  display: grid;
  grid-template-rows: repeat(3, auto);
  grid-template-columns: auto;
  justify-items: center;
  gap: var(--spacing-32);
  width: clamp(34.3rem, 90vw, 144rem);
  margin: 0 auto;

  .content-group-1,
  .content-group-2,
  .content-group-3,
  .container {
    display: flex;
    width: 100%;
    flex-direction: column;
    gap: var(--spacing-32);
  }

  .content-group-1 {
    min-width: 34.3rem;
  }

  /* TABLET */
  @media (min-width: 768px) {
    .content-group-3 {
      flex-direction: row;
      gap: var(--spacing-32);
    }
  }

  /* DESKTOP */
  @media (min-width: 1440px) {
    grid-template-columns: 25.6rem 1fr;
    grid-template-rows: 1fr auto;
    max-width: 106.24rem;
    width: 100%;

    .content-group-1 {
      grid-column: 2/3;
      grid-row: 1/2;
      max-height: 60.3rem;
      height: 100%;
      width: 100%;
    }

    .content-group-2 {
      grid-column: 2/3;
      grid-row: 2/3;
      flex-direction: row-reverse;
      //min-width: 80.32rem;
      width: 100%;
    }

    .content-group-3 {
      grid-column: 1/2;
      grid-row: 1/-1;
      flex-direction: column;
    }

    .container {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
      height: 100%;
    }
  }
`;

export default Wrapper;
