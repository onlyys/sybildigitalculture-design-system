import { default as React } from 'react';

interface InputProps {
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    size?: 'sm' | 'md' | 'lg';
}
declare const Input: React.FC<InputProps>;
export default Input;
//# sourceMappingURL=Input.d.ts.map