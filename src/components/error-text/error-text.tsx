import React from "react";
import Text from "../typograpy/text";


interface FormikErrorTextProps {
    error: string | number | any;
    touch: boolean | any;
}

export const FormikErrorText = ({ error, touch }: FormikErrorTextProps) => {
    if (error && touch) {
        return (
            <Text size={"xs"} color={'#ff8787'} pt={5} align={'center'}>
                {error}
            </Text>
        )
    }
    return null
}