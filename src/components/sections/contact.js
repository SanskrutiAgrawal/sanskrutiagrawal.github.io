// import React, { useEffect, useRef } from 'react';
// import PropTypes from 'prop-types';
// import sr from '@utils/sr';
// import { srConfig, email } from '@config';
// import styled from 'styled-components';
// import { theme, mixins, media, Section, Heading } from '@styles';
// const { colors, fontSizes, fonts } = theme;

// const StyledContainer = styled(Section)`
//   text-align: center;
//   max-width: 600px;
//   margin: 0 auto 100px;
//   a {
//     ${mixins.inlineLink};
//   }
// `;
// const StyledHeading = styled(Heading)`
//   display: block;
//   color: ${colors.green};
//   font-size: ${fontSizes.md};
//   font-family: ${fonts.SFMono};
//   font-weight: normal;
//   margin-bottom: 20px;
//   justify-content: center;
//   ${media.desktop`font-size: ${fontSizes.sm};`};
//   &:before {
//     bottom: 0;
//     font-size: ${fontSizes.sm};
//     ${media.desktop`font-size: ${fontSizes.smish};`};
//   }
//   &:after {
//     display: none;
//   }
// `;
// const StyledTitle = styled.h4`
//   margin: 0 0 20px;
//   font-size: 60px;
//   ${media.desktop`font-size: 50px;`};
//   ${media.tablet`font-size: 40px;`};
// `;
// const StyledEmailLink = styled.a`
//   ${mixins.bigButton};
//   margin-top: 50px;
// `;

// const Contact = ({ data }) => {
//   const { frontmatter, html } = data[0].node;
//   const { title, buttonText } = frontmatter;
//   const revealContainer = useRef(null);
//   useEffect(() => sr.reveal(revealContainer.current, srConfig()), []);

//   return (
//     <StyledContainer id="contact" ref={revealContainer}>
//       <StyledHeading>What&apos;s Next?</StyledHeading>

//       <StyledTitle>{title}</StyledTitle>

//       <div dangerouslySetInnerHTML={{ __html: html }} />

//       <StyledEmailLink href={`mailto:${email}`} target="_blank" rel="nofollow noopener noreferrer">
//         {buttonText}
//       </StyledEmailLink>
//     </StyledContainer>
//   );
// };

// Contact.propTypes = {
//   data: PropTypes.array.isRequired,
// };

// export default Contact;


import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import sr from '@utils/sr';
import { srConfig, email } from '@config';
import styled from 'styled-components';
import { theme, mixins, Section } from '@styles';

const { colors, fontSizes, fonts } = theme;

const StyledContainer = styled(Section)`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 20px;
  a {
    ${mixins.inlineLink};
  }
`;

const StyledHeading = styled.h2`
  font-size: clamp(40px, 5vw, 60px);
  font-weight: 600;
  margin: 0 0 0px;
  color: ${colors.lightestSlate};
`;

const StyledTitle = styled.h2`
  font-size: 16px;
  font-family: ${fonts.SFMono};
  color: ${colors.green};
  font-weight: normal;
  margin-bottom: 20px;
  justify-content: center;
  &:before {
    bottom: 0;
    font-size: ${fontSizes.sm};
  }
  &:after {
    display: none;
  }
`;

const StyledContent = styled.div`
  font-size: 18px;
  margin-bottom: 50px;
`;

const StyledButtonBar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px; /* Space between buttons */
  flex-wrap: wrap; 
`;

const StyledBoxButton = styled.a`
  ${mixins.smallButton}; 
  padding: 1.25rem 2rem; /* Comfortable padding */
  font-size: ${fontSizes.sm};
  font-weight: 500;

  &:hover {
    background-color: ${colors.transGreen};
  }
`;

const Contact = ({ data }) => {
  const { frontmatter, html } = data[0].node;
  const revealContainer = useRef(null);

  useEffect(() => {
    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledContainer id="contact" ref={revealContainer}>
      <StyledTitle>04. What&apos;s Next?</StyledTitle>

      <StyledHeading>{frontmatter.title}</StyledHeading>

      <StyledContent dangerouslySetInnerHTML={{ __html: html }} />

      <StyledButtonBar>

        <StyledBoxButton
          href="https://www.linkedin.com/in/your-profile" 
          target="_blank"
          rel="nofollow noopener noreferrer">
          LinkedIn
        </StyledBoxButton>

        <StyledBoxButton href={`mailto:${email}`}>
          Mail Me
        </StyledBoxButton>

        <StyledBoxButton
          href="/resume.pdf"
          target="_blank"
          rel="nofollow noopener noreferrer">
          Resume
        </StyledBoxButton>

      </StyledButtonBar>

    </StyledContainer>
  );
};

Contact.propTypes = {
  data: PropTypes.array.isRequired,
};

export default Contact;