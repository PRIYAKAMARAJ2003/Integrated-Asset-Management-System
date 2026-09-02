import { getAssets } from "./assetsApi";
import { mockAssets } from "./mockAssets";


export async function loadAssets() {

    try {

        const response = await getAssets();

        /*
         * Azure Function may return:
         *
         * {
         *     status: "success",
         *     data: [...]
         * }
         *
         * or directly:
         *
         * [...]
         */

        if (Array.isArray(response)) {

            return {
                data: response,
                source: "api"
            };

        }

        if (
            response &&
            Array.isArray(response.data)
        ) {

            return {
                data: response.data,
                source: "api"
            };

        }

        throw new Error(
            "Invalid asset API response format."
        );

    } catch (error) {

        console.warn(
            "Azure API unavailable. Using sample asset data.",
            error
        );

        return {
            data: mockAssets,
            source: "mock"
        };

    }

}