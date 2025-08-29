import Wrapper from "../assets/wrappers/ContentWrite";
import ai from "../assets/images/illustration-ai-content.webp";

const ContentWrite = () => {
  return (
    <Wrapper>
      <div className='title-container'>
        <h2>Write your content using AI.</h2>
      </div>
      <div className='image-container'>
        <img src={ai} alt='ai' />
      </div>
    </Wrapper>
  );
};
export default ContentWrite;
