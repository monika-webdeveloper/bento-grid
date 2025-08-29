import styled from "styled-components";

const Wrapper = styled.article`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: var(--white);
  padding: var(--spacing-24);
  gap: var(--spacing-24);
  border-radius: var(--radius);

  .title-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    h3 {
      font-size: var(--font-46);
      line-height: 4.2rem;
      font-weight: var(--weight-400);
      letter-spacing: -4%;
    }

    p {
      font-size: var(--font-18);
    }
  }

  .image-container {
    width: 17.893rem;
    height: 6.658rem;
    img {
      width: 100%;
      height: 100%;
    }
  }

  /* TABLET */
  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
  }

  /* DESKTOP */

  @media (min-width: 1440px) {
    flex-direction: column;
    min-width: 25.6rem;
    width: 100%;
  }
`;

export default Wrapper;
