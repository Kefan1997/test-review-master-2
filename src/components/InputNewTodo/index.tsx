import React from 'react';
import styles from './InputNewTodo.module.css'

type InputNewTodoProps = {
    todoTitle: string,
    onChange: (todoTitle: string) => void,
    onSubmit: (todo: any) => void, // Avoid any, define Todo type

}
type InputNewTodoState = {
    value: string
}

// I would recommend to use functional component with hooks instead of class component, but it's not a big deal
export class InputNewTodo extends React.Component<InputNewTodoProps, InputNewTodoState> {
    // Component is controlled by todoTitle prop, so local state.value is redundant and can be removed. Avoid duplicating source of truth.
    componentDidUpdate(prevProps: Readonly<InputNewTodoProps>, prevState: Readonly<InputNewTodoState>, snapshot?: any) {
        if (this.props.todoTitle !== prevProps.todoTitle) {
            this.setState({value: this.props.todoTitle})
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange(e.target.value);
    }

    // State is never initialized but used in the method. Consider initializing state or remove it
    handleKeyDown = (event: React.KeyboardEvent) => { // Prefer React.KeyboardEvent<HTMLInputElement> for better typing
        // Use event.key === 'Enter instead of deprecated keyCode
        if (event.keyCode !== 13) {
            return;
        }

        event.preventDefault();

        // This may fail if state is not set.
        var val = this.state.value.trim(); // use const instead of var

        if (val) {
            this.props.onSubmit({
                title: this.state.value, // You trim for validation but submit untrimmed value. Consider submitting val instead of this.state.value
                isDone: false,
            });
            this.props.onChange(''); // Since the input is controlled, cleating should rely on updating todoTitle in parent, another reason to remove local state
        }
    }

    render() {
        return (
            <input
                className={styles['new-todo']}
                type="text"
                value={this.props.todoTitle}
                onChange={this.handleChange}
                onKeyDown={this.handleKeyDown}
                placeholder="What needs to be done?"
            />
        );
    }
}
