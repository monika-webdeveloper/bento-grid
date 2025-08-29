import Wrapper from "../assets/wrappers/ContentPercent";
import avatar from "../assets/images/illustration-audience-growth.webp";

const ContentPercent = () => {
  return (
    <Wrapper>
      <div className='title-container'>
        <h3>
          <span>&gt;</span>56%
        </h3>
        <p>faster audience growth</p>
      </div>
      <div className='image-container'>
        <img src={avatar} alt='avatar' />
      </div>
    </Wrapper>
  );
};
export default ContentPercent;
