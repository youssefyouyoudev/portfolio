<x-filament-panels::page>
    <x-filament::section heading="Compare inquiry cohorts">
        <form wire:submit="compare" class="flex flex-wrap items-end gap-4">
            @foreach (['from' => 'From', 'until' => 'Through'] as $key => $label)
                <div>
                    <label for="{{ $key }}">{{ $label }}</label>
                    <x-filament::input.wrapper>
                        <x-filament::input type="date" id="{{ $key }}" wire:model="{{ $key }}" required />
                    </x-filament::input.wrapper>
                    @error($key) <p role="alert">{{ $message }}</p> @enderror
                </div>
            @endforeach
            <x-filament::button type="submit">Compare</x-filament::button>
        </form>
        <p class="mt-4 text-sm">Includes non-deleted inquiries received on these dates and their outcomes recorded to date. The comparison covers the preceding period of equal length. Recent inquiries have had less time to convert.</p>
    </x-filament::section>

    <x-filament::section heading="Conversion funnel">
        <div class="overflow-x-auto">
            <table class="w-full text-start text-sm">
                <thead><tr>
                    <th scope="col" class="text-start">Measure</th>
                    @foreach ([$current, $previous] as $period)
                        <th scope="col" class="text-end">{{ $period['from'] }} – {{ $period['until'] }}</th>
                    @endforeach
                </tr></thead>
                <tbody>
                    @foreach ($current['totals'] as $name => $total)
                        <tr>
                            <th scope="row" class="py-2 text-start font-medium">{{ $name }}</th>
                            <td class="text-end">{{ $total }}</td>
                            <td class="text-end">{{ $previous['totals'][$name] }}</td>
                        </tr>
                    @endforeach
                    <tr><th scope="row" class="text-start">Inquiry to new customer</th>
                        @foreach ([$current, $previous] as $period)
                            <td class="text-end">{{ $period['totals']['Inquiries'] ? number_format(100 * $period['totals']['Customers acquired'] / $period['totals']['Inquiries'], 1).'%' : '—' }}</td>
                        @endforeach
                    </tr>
                </tbody>
            </table>
        </div>
        <p class="mt-4 text-sm">Each stage counts inquiries with recorded evidence. Skipped stages are left uncounted. Quotation totals count distinct documents per inquiry. A won status alone does not count as a new customer.</p>
    </x-filament::section>

    <x-filament::section heading="Current period by source, service, language and month">
        <p class="text-sm">Source applies only to inquiries. Missing or declined attribution is grouped as unattributed.</p>
        @foreach ($current['groups'] as $name => $segments)
            <div class="mt-4 overflow-x-auto">
                <table class="w-full text-sm">
                    <thead><tr>
                        <th scope="col" class="text-start">{{ $name }}</th>
                        <th scope="col" class="text-end">Inquiries</th>
                        <th scope="col" class="text-end">Customers</th>
                        <th scope="col" class="text-end">Conversion</th>
                    </tr></thead>
                    <tbody>
                        @forelse ($segments as $label => $row)
                            <tr>
                                <th class="text-start font-medium" scope="row">{{ $label }}</th>
                                <td class="text-end">{{ $row['inquiries'] }}</td>
                                <td class="text-end">{{ $row['acquired'] }}</td>
                                <td class="text-end">{{ number_format(100 * $row['acquired'] / $row['inquiries'], 1) }}%</td>
                            </tr>
                        @empty
                            <tr><td colspan="4">No inquiries in this period.</td></tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        @endforeach
    </x-filament::section>

    <x-filament::section heading="Log a verified milestone">
        <p class="text-sm">Use the inquiry number and a non-personal quotation reference. Check the original document or acceptance evidence before logging it. Record a new customer only once, after confirming the accepted project and received payment. This log does not create documents or collect payments.</p>
        <form wire:submit="recordMilestone" class="mt-4 grid gap-4">
            <div>
                <label for="leadId">Inquiry number</label>
                <x-filament::input.wrapper>
                    <x-filament::input id="leadId" type="number" min="1" wire:model="leadId" required />
                </x-filament::input.wrapper>
                @error('leadId') <p role="alert">{{ $message }}</p> @enderror
            </div>
            <div>
                <label for="reference">Quotation reference</label>
                <x-filament::input.wrapper>
                    <x-filament::input id="reference" type="text" maxlength="50" wire:model="reference" required />
                </x-filament::input.wrapper>
                @error('reference') <p role="alert">{{ $message }}</p> @enderror
            </div>
            <div>
                <label for="milestone">Milestone</label>
                <x-filament::input.wrapper>
                    <x-filament::input.select id="milestone" wire:model="milestone">
                        <option value="quote_created">Quotation created</option>
                        <option value="quote_accepted">Quotation accepted</option>
                        <option value="client_converted">New customer acquired</option>
                    </x-filament::input.select>
                </x-filament::input.wrapper>
                @error('milestone') <p role="alert">{{ $message }}</p> @enderror
            </div>
            <label><x-filament::input.checkbox wire:model="verified" required /> I verified the source evidence for this milestone.</label>
            @error('verified') <p role="alert">{{ $message }}</p> @enderror
            <div><x-filament::button type="submit">Record milestone</x-filament::button></div>
        </form>
    </x-filament::section>
</x-filament-panels::page>
