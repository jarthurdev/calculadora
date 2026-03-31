import styled from 'styled-components';

export const ButtonContainer = styled.button`
    padding: 20px;
    border-radius: 25px;
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
    border: 1px solid #070707;
    background-color: #272726;
    color: #fff;
    font-size: 24px;
    font-weight: bold;
    flex: 1;
    margin: 5px;
    transition: all 0.3s ease-in-out;
    
    &:hover {
        background-color: #3a3a3a;
        cursor: pointer;
        box-shadow: 0px 6px 6px rgba(0, 0, 0, 0.35);
        animation: hoverEffect 0.3s ease-in-out;
    }
`;