/**
 * Plugin to enable dynamic image names via variables.
 */
module.exports = class ServerlessEcrAliasPlugin {
    static tags = ['build'];

    /**
     * Initializes this plugin.
     */
    constructor(sls) {
        let images = sls.service.provider?.ecr?.images || {};

        for (const [name, options] of Object.entries(images)) {
            if (!options.alias) {
                continue;
            }

            images[options.alias] = options;

            delete images[name];
            delete options.alias;
        }
    }
};
