import cls from './Input.module.css'

interface Props {
    value: string
    onChange: (query: string) => void
}

export const AppInput = (props: Props) => {
    const { onChange, value } = props
    return (
        <input
            type="text"
            name="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className={cls.input}
            placeholder="Write a message"
        />
    )
}
