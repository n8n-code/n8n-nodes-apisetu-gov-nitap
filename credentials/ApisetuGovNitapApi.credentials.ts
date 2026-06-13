import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovNitapApi implements ICredentialType {
        name = 'N8nDevApisetuGovNitapApi';

        displayName = 'Apisetu Gov Nitap API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovNitap/apisetu-gov-nitap.svg', dark: 'file:../nodes/ApisetuGovNitap/apisetu-gov-nitap.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/nitap/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/nitap/v3',
                        description: 'The base URL of your Apisetu Gov Nitap API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
