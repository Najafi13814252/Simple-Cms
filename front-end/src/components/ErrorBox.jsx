const ErrorBox = ({ msg }) => {
    return (
        <>
            <h1 className="bg-red-500 text-white text-center text-3xl py-2 rounded-sm my-4">هیچ {msg} یافت نشد!</h1>
        </>
    );
}

export default ErrorBox;