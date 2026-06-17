module.exports.hello = async (event) => {

    const name = event.queryStringParameters?.name || "Usuario";

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: `Hola ${name} desde Serverless`
        })
    };
};