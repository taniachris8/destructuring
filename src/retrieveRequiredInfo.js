export default function retrieveRequiredInfo({ special }) {
    const resultArr = special.map(
        ({ id, name, description = "Описание недоступно", icon }) => {
            return { id, name, description, icon };
        }
    );

    return resultArr;
};