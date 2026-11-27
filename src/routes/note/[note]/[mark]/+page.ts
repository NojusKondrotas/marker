export async function load( { params } ) {
    return {
        note: params.note,
        mark: params.mark
    };
}