// import React, { Component } from 'react';
// import { Link } from 'gatsby';
// import Helmet from 'react-helmet';
// import PropTypes from 'prop-types';
// import { CSSTransition, TransitionGroup } from 'react-transition-group';
// import { throttle } from '@utils';
// import { navLinks, navHeight } from '@config';
// import { Menu } from '@components';
// import { IconLogo } from '@components/icons';
// import styled from 'styled-components';
// import { theme, mixins, media } from '@styles';
// const { colors, fontSizes, fonts, loaderDelay } = theme;

// const StyledContainer = styled.header`
//   ${mixins.flexBetween};
//   position: fixed;
//   top: 0;
//   padding: 0px 50px;
//   background-color: ${colors.navy};
//   transition: ${theme.transition};
//   z-index: 11;
//   filter: none !important;
//   pointer-events: auto !important;
//   user-select: auto !important;
//   width: 100%;
//   height: ${props => (props.scrollDirection === 'none' ? theme.navHeight : theme.navScrollHeight)};
//   box-shadow: ${props =>
//     props.scrollDirection === 'up' ? `0 10px 30px -10px ${colors.shadowNavy}` : 'none'};
//   transform: translateY(
//     ${props => (props.scrollDirection === 'down' ? `-${theme.navScrollHeight}` : '0px')}
//   );
//   ${media.desktop`padding: 0 40px;`};
//   ${media.tablet`padding: 0 25px;`};
// `;
// const StyledNav = styled.nav`
//   ${mixins.flexBetween};
//   position: relative;
//   width: 100%;
//   color: ${colors.lightestSlate};
//   font-family: ${fonts.SFMono};
//   counter-reset: item 0;
//   z-index: 12;
// `;
// const StyledLogo = styled.div`
//   ${mixins.flexCenter};
//   a {
//     display: block;
//     color: ${colors.green};
//     width: 42px;
//     height: 42px;
//     &:hover,
//     &:focus {
//       svg {
//         fill: ${colors.transGreen};
//       }
//     }
//     svg {
//       fill: none;
//       transition: ${theme.transition};
//       user-select: none;
//     }
//   }
// `;
// const StyledHamburger = styled.div`
//   ${mixins.flexCenter};
//   overflow: visible;
//   margin: 0 -12px 0 0;
//   padding: 15px;
//   cursor: pointer;
//   transition-timing-function: linear;
//   transition-duration: 0.15s;
//   transition-property: opacity, filter;
//   text-transform: none;
//   color: inherit;
//   border: 0;
//   background-color: transparent;
//   display: none;
//   ${media.tablet`display: flex;`};
// `;
// const StyledHamburgerBox = styled.div`
//   position: relative;
//   display: inline-block;
//   width: ${theme.hamburgerWidth}px;
//   height: 24px;
// `;
// const StyledHamburgerInner = styled.div`
//   background-color: ${colors.green};
//   position: absolute;
//   width: ${theme.hamburgerWidth}px;
//   height: 2px;
//   border-radius: ${theme.borderRadius};
//   top: 50%;
//   left: 0;
//   right: 0;
//   transition-duration: 0.22s;
//   transition-property: transform;
//   transition-delay: ${props => (props.menuOpen ? `0.12s` : `0s`)};
//   transform: rotate(${props => (props.menuOpen ? `225deg` : `0deg`)});
//   transition-timing-function: cubic-bezier(
//     ${props => (props.menuOpen ? `0.215, 0.61, 0.355, 1` : `0.55, 0.055, 0.675, 0.19`)}
//   );
//   &:before,
//   &:after {
//     content: '';
//     display: block;
//     background-color: ${colors.green};
//     position: absolute;
//     left: auto;
//     right: 0;
//     width: ${theme.hamburgerWidth}px;
//     height: 2px;
//     transition-timing-function: ease;
//     transition-duration: 0.15s;
//     transition-property: transform;
//     border-radius: 4px;
//   }
//   &:before {
//     width: ${props => (props.menuOpen ? `100%` : `120%`)};
//     top: ${props => (props.menuOpen ? `0` : `-10px`)};
//     opacity: ${props => (props.menuOpen ? 0 : 1)};
//     transition: ${props => (props.menuOpen ? theme.hamBeforeActive : theme.hamBefore)};
//   }
//   &:after {
//     width: ${props => (props.menuOpen ? `100%` : `80%`)};
//     bottom: ${props => (props.menuOpen ? `0` : `-10px`)};
//     transform: rotate(${props => (props.menuOpen ? `-90deg` : `0`)});
//     transition: ${props => (props.menuOpen ? theme.hamAfterActive : theme.hamAfter)};
//   }
// `;
// const StyledLink = styled.div`
//   display: flex;
//   align-items: center;
//   ${media.tablet`display: none;`};
// `;
// const StyledList = styled.ol`
//   ${mixins.flexBetween};
//   padding: 0;
//   margin: 0;
//   list-style: none;
// `;
// const StyledListItem = styled.li`
//   margin: 0 10px;
//   position: relative;
//   font-size: ${fontSizes.smish};
//   counter-increment: item 1;
//   &:before {
//     content: '0' counter(item) '.';
//     text-align: right;
//     color: ${colors.green};
//     font-size: ${fontSizes.xs};
//   }
// `;
// const StyledListLink = styled(Link)`
//   padding: 12px 10px;
// `;
// const StyledResumeButton = styled.a`
//   ${mixins.smallButton};
//   margin-left: 10px;
//   font-size: ${fontSizes.smish};
// `;

// const DELTA = 5;

// class Nav extends Component {
//   state = {
//     isMounted: !this.props.isHome,
//     menuOpen: false,
//     scrollDirection: 'none',
//     lastScrollTop: 0,
//   };

//   componentDidMount() {
//     setTimeout(
//       () =>
//         this.setState({ isMounted: true }, () => {
//           window.addEventListener('scroll', () => throttle(this.handleScroll()));
//           window.addEventListener('resize', () => throttle(this.handleResize()));
//           window.addEventListener('keydown', e => this.handleKeydown(e));
//         }),
//       100,
//     );
//   }

//   componentWillUnmount() {
//     window.removeEventListener('scroll', () => this.handleScroll());
//     window.removeEventListener('resize', () => this.handleResize());
//     window.removeEventListener('keydown', e => this.handleKeydown(e));
//   }

//   toggleMenu = () => this.setState({ menuOpen: !this.state.menuOpen });

//   handleScroll = () => {
//     const { isMounted, menuOpen, scrollDirection, lastScrollTop } = this.state;
//     const fromTop = window.scrollY;

//     // Make sure they scroll more than DELTA
//     if (!isMounted || Math.abs(lastScrollTop - fromTop) <= DELTA || menuOpen) {
//       return;
//     }

//     if (fromTop < DELTA) {
//       this.setState({ scrollDirection: 'none' });
//     } else if (fromTop > lastScrollTop && fromTop > navHeight) {
//       if (scrollDirection !== 'down') {
//         this.setState({ scrollDirection: 'down' });
//       }
//     } else if (fromTop + window.innerHeight < document.body.scrollHeight) {
//       if (scrollDirection !== 'up') {
//         this.setState({ scrollDirection: 'up' });
//       }
//     }

//     this.setState({ lastScrollTop: fromTop });
//   };

//   handleResize = () => {
//     if (window.innerWidth > 768 && this.state.menuOpen) {
//       this.toggleMenu();
//     }
//   };

//   handleKeydown = e => {
//     if (!this.state.menuOpen) {
//       return;
//     }

//     if (e.which === 27 || e.key === 'Escape') {
//       this.toggleMenu();
//     }
//   };

//   render() {
//     const { isMounted, menuOpen, scrollDirection } = this.state;
//     const { isHome } = this.props;
//     const timeout = isHome ? loaderDelay : 0;
//     const fadeClass = isHome ? 'fade' : '';
//     const fadeDownClass = isHome ? 'fadedown' : '';

//     return (
//       <StyledContainer scrollDirection={scrollDirection}>
//         <Helmet>
//           <body className={menuOpen ? 'blur' : ''} />
//         </Helmet>
//         <StyledNav>
//           <TransitionGroup component={null}>
//             {isMounted && (
//               <CSSTransition classNames={fadeClass} timeout={timeout}>
//                 <StyledLogo tabindex="-1">
//                   {isHome ? (
//                     <a href="/" aria-label="home">
//                       <IconLogo />
//                     </a>
//                   ) : (
//                     <Link to="/" aria-label="home">
//                       <IconLogo />
//                     </Link>
//                   )}
//                 </StyledLogo>
//               </CSSTransition>
//             )}
//           </TransitionGroup>

//           <TransitionGroup component={null}>
//             {isMounted && (
//               <CSSTransition classNames={fadeClass} timeout={timeout}>
//                 <StyledHamburger onClick={this.toggleMenu}>
//                   <StyledHamburgerBox>
//                     <StyledHamburgerInner menuOpen={menuOpen} />
//                   </StyledHamburgerBox>
//                 </StyledHamburger>
//               </CSSTransition>
//             )}
//           </TransitionGroup>

//           <StyledLink>
//             <StyledList>
//               <TransitionGroup component={null}>
//                 {isMounted &&
//                   navLinks &&
//                   navLinks.map(({ url, name }, i) => (
//                     <CSSTransition key={i} classNames={fadeDownClass} timeout={timeout}>
//                       <StyledListItem
//                         key={i}
//                         style={{ transitionDelay: `${isHome ? i * 100 : 0}ms` }}>
//                         <StyledListLink to={url}>{name}</StyledListLink>
//                       </StyledListItem>
//                     </CSSTransition>
//                   ))}
//               </TransitionGroup>
//             </StyledList>

//             {/* <TransitionGroup component={null}>
//               {isMounted && (
//                 <CSSTransition classNames={fadeDownClass} timeout={timeout}>
//                   <div style={{ transitionDelay: `${isHome ? navLinks.length * 100 : 0}ms` }}>
//                     <StyledResumeButton
//                       href="/resume.pdf"
//                       target="_blank"
//                       rel="nofollow noopener noreferrer">
//                       Resume
//                     </StyledResumeButton>
//                   </div>
//                 </CSSTransition>
//               )}
//             </TransitionGroup> */}
//           </StyledLink>
//         </StyledNav>

//         <Menu menuOpen={menuOpen} toggleMenu={this.toggleMenu} />
//       </StyledContainer>
//     );
//   }
// }

// Nav.propTypes = {
//   isHome: PropTypes.bool,
// };

// export default Nav;

import React, { Component } from 'react';
import { Link } from 'gatsby';
import Helmet from 'react-helmet';
import PropTypes from 'prop-types';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { throttle } from '@utils';
import { navLinks, navHeight } from '@config';
import { Menu } from '@components';
// IMPORT THE ICONS HERE
import { IconLogo, IconGitHub, IconLinkedin } from '@components/icons';
import styled from 'styled-components';
import { theme, mixins, media } from '@styles';
const { colors, fontSizes, fonts, loaderDelay } = theme;

const StyledContainer = styled.header`
  ${mixins.flexBetween};
  position: fixed;
  top: 0;
  padding: 0px 50px;
  background-color: ${colors.navy};
  transition: ${theme.transition};
  z-index: 11;
  filter: none !important;
  pointer-events: auto !important;
  user-select: auto !important;
  width: 100%;
  height: ${props => (props.scrollDirection === 'none' ? theme.navHeight : theme.navScrollHeight)};
  box-shadow: ${props =>
    props.scrollDirection === 'up' ? `0 10px 30px -10px ${colors.shadowNavy}` : 'none'};
  transform: translateY(
    ${props => (props.scrollDirection === 'down' ? `-${theme.navScrollHeight}` : '0px')}
  );
  ${media.desktop`padding: 0 40px;`};
  ${media.tablet`padding: 0 25px;`};
`;

const StyledNav = styled.nav`
  ${mixins.flexBetween};
  position: relative;
  width: 100%;
  color: ${colors.lightestSlate};
  font-family: ${fonts.SFMono};
  counter-reset: item 0;
  z-index: 12;
`;

const StyledLeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 30px;
`;

const StyledLogo = styled.div`
  ${mixins.flexCenter};
  a {
    display: block;
    color: ${colors.green};
    width: 42px;
    height: 42px;
    &:hover,
    &:focus {
      svg {
        fill: ${colors.transGreen};
      }
    }
    svg {
      fill: none;
      transition: ${theme.transition};
      user-select: none;
    }
  }
`;

const StyledIconsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
  ${media.tablet`display: none;`};

  a.icon-link {
    color: ${colors.lightSlate};
    display: flex;
    align-items: center;
    transition: ${theme.transition};
    
    &:hover {
      color: ${colors.green};
      transform: translateY(-3px);
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

const StyledResumeButton = styled.a`
  ${mixins.smallButton};
  padding: 0.5rem 1rem;
  font-size: ${fontSizes.xs};
  line-height: 1;
  margin-left: 10px;
`;

const StyledHamburger = styled.div`
  ${mixins.flexCenter};
  overflow: visible;
  margin: 0 -12px 0 0;
  padding: 15px;
  cursor: pointer;
  transition-timing-function: linear;
  transition-duration: 0.15s;
  transition-property: opacity, filter;
  text-transform: none;
  color: inherit;
  border: 0;
  background-color: transparent;
  display: none;
  ${media.tablet`display: flex;`};
`;

const StyledHamburgerBox = styled.div`
  position: relative;
  display: inline-block;
  width: ${theme.hamburgerWidth}px;
  height: 24px;
`;

const StyledHamburgerInner = styled.div`
  background-color: ${colors.green};
  position: absolute;
  width: ${theme.hamburgerWidth}px;
  height: 2px;
  border-radius: ${theme.borderRadius};
  top: 50%;
  left: 0;
  right: 0;
  transition-duration: 0.22s;
  transition-property: transform;
  transition-delay: ${props => (props.menuOpen ? `0.12s` : `0s`)};
  transform: rotate(${props => (props.menuOpen ? `225deg` : `0deg`)});
  transition-timing-function: cubic-bezier(
    ${props => (props.menuOpen ? `0.215, 0.61, 0.355, 1` : `0.55, 0.055, 0.675, 0.19`)}
  );
  &:before,
  &:after {
    content: '';
    display: block;
    background-color: ${colors.green};
    position: absolute;
    left: auto;
    right: 0;
    width: ${theme.hamburgerWidth}px;
    height: 2px;
    transition-timing-function: ease;
    transition-duration: 0.15s;
    transition-property: transform;
    border-radius: 4px;
  }
  &:before {
    width: ${props => (props.menuOpen ? `100%` : `120%`)};
    top: ${props => (props.menuOpen ? `0` : `-10px`)};
    opacity: ${props => (props.menuOpen ? 0 : 1)};
    transition: ${props => (props.menuOpen ? theme.hamBeforeActive : theme.hamBefore)};
  }
  &:after {
    width: ${props => (props.menuOpen ? `100%` : `80%`)};
    bottom: ${props => (props.menuOpen ? `0` : `-10px`)};
    transform: rotate(${props => (props.menuOpen ? `-90deg` : `0`)});
    transition: ${props => (props.menuOpen ? theme.hamAfterActive : theme.hamAfter)};
  }
`;

const StyledLink = styled.div`
  display: flex;
  align-items: center;
  ${media.tablet`display: none;`};
`;

const StyledList = styled.ol`
  ${mixins.flexBetween};
  padding: 0;
  margin: 0;
  list-style: none;
`;

const StyledListItem = styled.li`
  margin: 0 10px;
  position: relative;
  font-size: ${fontSizes.smish};
  counter-increment: item 1;
  &:before {
    content: '0' counter(item) '.';
    text-align: right;
    color: ${colors.green};
    font-size: ${fontSizes.xs};
  }
`;

const StyledListLink = styled(Link)`
  padding: 12px 10px;
`;

const DELTA = 5;

class Nav extends Component {
  state = {
    isMounted: !this.props.isHome,
    menuOpen: false,
    scrollDirection: 'none',
    lastScrollTop: 0,
  };

  componentDidMount() {
    setTimeout(
      () =>
        this.setState({ isMounted: true }, () => {
          window.addEventListener('scroll', () => throttle(this.handleScroll()));
          window.addEventListener('resize', () => throttle(this.handleResize()));
          window.addEventListener('keydown', e => this.handleKeydown(e));
        }),
      100,
    );
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', () => this.handleScroll());
    window.removeEventListener('resize', () => this.handleResize());
    window.removeEventListener('keydown', e => this.handleKeydown(e));
  }

  toggleMenu = () => this.setState({ menuOpen: !this.state.menuOpen });

  handleScroll = () => {
    const { isMounted, menuOpen, scrollDirection, lastScrollTop } = this.state;
    const fromTop = window.scrollY;

    if (!isMounted || Math.abs(lastScrollTop - fromTop) <= DELTA || menuOpen) {
      return;
    }

    if (fromTop < DELTA) {
      this.setState({ scrollDirection: 'none' });
    } else if (fromTop > lastScrollTop && fromTop > navHeight) {
      if (scrollDirection !== 'down') {
        this.setState({ scrollDirection: 'down' });
      }
    } else if (fromTop + window.innerHeight < document.body.scrollHeight) {
      if (scrollDirection !== 'up') {
        this.setState({ scrollDirection: 'up' });
      }
    }

    this.setState({ lastScrollTop: fromTop });
  };

  handleResize = () => {
    if (window.innerWidth > 768 && this.state.menuOpen) {
      this.toggleMenu();
    }
  };

  handleKeydown = e => {
    if (!this.state.menuOpen) {
      return;
    }

    if (e.which === 27 || e.key === 'Escape') {
      this.toggleMenu();
    }
  };

  render() {
    const { isMounted, menuOpen, scrollDirection } = this.state;
    const { isHome } = this.props;
    const timeout = isHome ? loaderDelay : 0;
    const fadeClass = isHome ? 'fade' : '';
    const fadeDownClass = isHome ? 'fadedown' : '';

    return (
      <StyledContainer scrollDirection={scrollDirection}>
        <Helmet>
          <body className={menuOpen ? 'blur' : ''} />
        </Helmet>
        <StyledNav>
          
          {/* --- LEFT SIDE: LOGO + ICONS --- */}
          <StyledLeftSection>
            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition classNames={fadeClass} timeout={timeout}>
                  <StyledLogo tabindex="-1">
                    {isHome ? (
                      <a href="/" aria-label="home">
                        <IconLogo />
                      </a>
                    ) : (
                      <Link to="/" aria-label="home">
                        <IconLogo />
                      </Link>
                    )}
                  </StyledLogo>
                </CSSTransition>
              )}
            </TransitionGroup>

            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition classNames={fadeDownClass} timeout={timeout}>
                  <StyledIconsContainer style={{ transitionDelay: '100ms' }}>
                    
                    {/* 1. New Cleaner Mail Icon */}
                    {/* <a href="mailto:sanskrutimagrawal@gmail.com" className="icon-link" aria-label="Email">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </a> */}

                    {/* Paper Plane Icon (Not Boxy) */}
                    {<a href="mailto:sanskrutimagrawal@gmail.com" className="icon-link" aria-label="Email">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                    </a>}

                    {/* 2. LinkedIn (Using Component) */}
                    <a href="https://linkedin.com/in/sanskrutimagrawal/" target="_blank" rel="nofollow noopener noreferrer" className="icon-link" aria-label="LinkedIn">
                      <IconLinkedin />
                    </a>

                    {/* 3. GitHub (Using Component) */}
                    <a href="https://github.com/sanskrutiagrawal" target="_blank" rel="nofollow noopener noreferrer" className="icon-link" aria-label="GitHub">
                      <IconGitHub />
                    </a>

                    {/* Resume Button */}
                    <StyledResumeButton
                      href="/resume.pdf"
                      target="_blank"
                      rel="nofollow noopener noreferrer">
                      View Resume
                    </StyledResumeButton>

                  </StyledIconsContainer>
                </CSSTransition>
              )}
            </TransitionGroup>
          </StyledLeftSection>

          {/* --- RIGHT SIDE: LINKS + HAMBURGER --- */}
          <TransitionGroup component={null}>
            {isMounted && (
              <CSSTransition classNames={fadeClass} timeout={timeout}>
                <StyledHamburger onClick={this.toggleMenu}>
                  <StyledHamburgerBox>
                    <StyledHamburgerInner menuOpen={menuOpen} />
                  </StyledHamburgerBox>
                </StyledHamburger>
              </CSSTransition>
            )}
          </TransitionGroup>

          <StyledLink>
            <StyledList>
              <TransitionGroup component={null}>
                {isMounted &&
                  navLinks &&
                  navLinks.map(({ url, name }, i) => (
                    <CSSTransition key={i} classNames={fadeDownClass} timeout={timeout}>
                      <StyledListItem
                        key={i}
                        style={{ transitionDelay: `${isHome ? i * 100 : 0}ms` }}>
                        <StyledListLink to={url}>{name}</StyledListLink>
                      </StyledListItem>
                    </CSSTransition>
                  ))}
              </TransitionGroup>
            </StyledList>
          </StyledLink>

        </StyledNav>
        <Menu menuOpen={menuOpen} toggleMenu={this.toggleMenu} />
      </StyledContainer>
    );
  }
}

Nav.propTypes = {
  isHome: PropTypes.bool,
};

export default Nav;