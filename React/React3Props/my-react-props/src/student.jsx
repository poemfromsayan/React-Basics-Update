import PropTypes from 'prop-types'

function Student(props) {

    console.log('Received props:', props);
    console.log('Default props defined:', Student.defaultProps);
    console.log('Name from props:', props.name, 'Default name:', Student.defaultProps?.name);

    const name = props.name ?? Student.defaultProps?.name ?? "Unknown";
    const age = props.age ?? Student.defaultProps?.age ?? 0;
    const isStudent = props.isStudent ?? Student.defaultProps?.isStudent ?? false;

    return(

        <div className="student">

            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isStudent ? "Yes" : "No"}</p>

        </div>

    )

}

Student.propTypes = {

    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool

}

Student.defaultProps = {

    name: "Unknown",
    age: 0,
    isStudent: false

    // I confirmed that newer versions of React experience troubles applying automatic props to undefined or null values. This was confirmed to be an issue with newer versions of React, comments in forums told showed evidence that the last version where defaultProps worked fine was 16.8-17.

    // During testing with React 19.1.1, observed that defaultProps do not automatically replace undefined/null values as documented in legacy React versions. This aligns with React's official deprecation of defaultProps for function components in favor of JavaScript default parameters (RFC #107). The defaultProps object is properly defined but not automatically merged with incoming props when they contain undefined values. References about this found in https://github.com/reactjs/rfcs/pull/107 and https://legacy.reactjs.org/blog/2019/08/08/react-v16.9.0.html#deprecating-defaultprops-on-function-components 

}

export default Student