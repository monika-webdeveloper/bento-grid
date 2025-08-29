import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: var(--purple-500);
  align-items: center;
  padding: var(--spacing-40) var(--spacing-32);
  row-gap: var(--spacing-24);
  font-weight: var(--weight-500);
  //letter-spacing: -6%;
  border-radius: var(--radius);

  .title-container h1 {
    font-size: var(--font-46);
    line-height: var(--spacing-48);
    letter-spacing: -4%;
    text-align: center;
    font-weight: var(--weight-500);
    color: var(--white);
    span {
      color: var(--yellow-500);
    }
  }

  .review {
    display: flex;
    flex-direction: column;
    align-items: center;
    row-gap: 0.8rem;
    p {
      font-size: var(--font-18);
      color: var(--white);
      line-height: var(--spacing-20);
      font-weight: var(--weight-400);
    }
  }
  .stars-container {
    width: 19.2rem;
    height: 3.2rem;
    img {
      width: 100%;
      height: 100%;
    }
  }

  /* TABLET */

  @media (min-width: 768px) {
    padding: var(--spacing-32);

    .title-container {
      max-width: 40rem;
      h1 {
        font-size: var(--font-54);
      }
    }
  }

  /* DESKTOP */

  @media (min-width: 1440px) {
    grid-column: 1/2;
    grid-row: 1/2;
    max-width: 54.4rem;
    //min-width: 54.4rem;
    width: 100%;
    height: 32.4rem;
    max-width: 54.4rem;
    width: 100%;
    //height: 100%;
    //height: 100%;
    //background-color: var(--purple-500);
    //display: flex;
    //flex-direction: column;
    //align-items: center;
    //align-content: center;
    justify-content: center;
    padding: var(--spacing-32);
    //row-gap: 2.4rem;
    //border-radius: 1rem;

    /* .title {
      font-size: var(--font-62);
      line-height: 5.8rem;
      text-align: center;
      //font-weight: var(--weight-400);
      //color: var(--white);
      letter-spacing: -3%;
    } */

    .review {
      //display: flex;
      //flex-direction: column;
      //align-items: center;
      //row-gap: 0.8rem;
      p {
        //font-size: var(--font-18);
        //color: var(--white);
        //line-height: 2rem;
      }
    }
    .stars-container {
      //width: 19.2rem;
      //height: 3.2rem;
      img {
        //width: 100%;
        //height: 100%;
      }
    }
  }
`;

export default Wrapper;
